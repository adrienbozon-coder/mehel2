import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import { buildMehelSystemInstruction, type SupportedLang } from './src/data/adrienProfile.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

// Standard Gemini client for text fallback / non-live requests
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta Live API client (required for gemini-4-live and /voices)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const DEFAULT_MALE_VOICE = 'Charon';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Serve public assets directly as well
  app.use(express.static(path.join(__dirname, 'public')));

  // List available professional male preset voices for Mehel
  app.get('/api/voices', async (_req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
        return;
      }
      const { voices = [] } = await liveAi.voices.list({
        type: ['prebuilt'],
        gender: ['male'],
        page_size: 30,
      });
      res.json({
        defaultVoice: DEFAULT_MALE_VOICE,
        voices: voices.map((v) => ({
          id: v.id,
          displayName: v.display_name,
          description: v.description,
          accent: v.accent,
          pitch: v.pitch,
          languageCode: v.language_code,
        })),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to fetch voices.';
      res.status(500).json({
        defaultVoice: DEFAULT_MALE_VOICE,
        voices: [],
        error: message,
      });
    }
  });

  // Text chat endpoint with Mehel (gemini-4-hydrogen)
  app.post('/api/chat', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
        return;
      }

      const {
        messages = [],
        language = 'fr',
      } = req.body as {
        messages?: Array<{ role: 'user' | 'assistant'; text: string }>;
        language?: SupportedLang;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const contents = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildMehelSystemInstruction(language),
        },
      });

      res.json({ reply: response.text ?? '' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Chat generation failed.';
      res.status(500).json({ error: message });
    }
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/live' });

  wss.on('connection', async (clientWs: WebSocket, req) => {
    if (!process.env.GEMINI_API_KEY) {
      clientWs.send(
        JSON.stringify({
          type: 'error',
          message: 'GEMINI_API_KEY is missing on the server.',
        })
      );
      clientWs.close();
      return;
    }

    const reqUrl = new URL(req.url || '/live', `http://${req.headers.host || 'localhost'}`);
    const langParam = (reqUrl.searchParams.get('lang') || 'fr') as SupportedLang;
    const voiceParam = reqUrl.searchParams.get('voice') || DEFAULT_MALE_VOICE;

    let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let closed = false;

    const safeSend = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    try {
      session = await liveAi.live.connect({
        model: 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: voiceParam,
              },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: buildMehelSystemInstruction(langParam),
        },
        callbacks: {
          onopen: () => {
            safeSend({ type: 'ready', voice: voiceParam, language: langParam });
          },
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;

            if (content?.inputTranscription?.text) {
              safeSend({
                type: 'inputTranscript',
                text: content.inputTranscription.text,
              });
            }

            if (content?.outputTranscription?.text) {
              safeSend({
                type: 'outputTranscript',
                text: content.outputTranscription.text,
              });
            }

            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                safeSend({
                  type: 'audio',
                  data: part.inlineData.data,
                });
              }
            }

            if (content?.interrupted) {
              safeSend({ type: 'interrupted' });
            }

            if (content?.turnComplete) {
              safeSend({ type: 'turnComplete' });
            }
          },
          onerror: (event: unknown) => {
            const message =
              event instanceof Error
                ? event.message
                : 'Live voice session encountered an error.';
            safeSend({ type: 'error', message });
          },
          onclose: () => {
            if (!closed) {
              safeSend({ type: 'closed' });
            }
          },
        },
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to connect to Gemini Live API.';
      safeSend({ type: 'error', message });
      clientWs.close();
      return;
    }

    clientWs.on('message', (rawData) => {
      if (!session || closed) return;
      try {
        const msg = JSON.parse(rawData.toString()) as {
          type?: string;
          audio?: string;
          data?: string;
          text?: string;
          language?: SupportedLang;
        };

        if (msg.type === 'audio' || msg.audio) {
          const audioBase64 = msg.data || msg.audio;
          if (audioBase64) {
            session.sendRealtimeInput({
              audio: { data: audioBase64, mimeType: 'audio/pcm;rate=16000' },
            });
          }
        } else if (msg.type === 'text' && msg.text) {
          session.sendRealtimeInput({
            text: msg.text,
          });
        } else if (msg.type === 'language' && msg.language) {
          session.sendContextUpdate({
            systemInstruction: buildMehelSystemInstruction(msg.language),
          });
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Invalid WebSocket message.';
        safeSend({ type: 'error', message });
      }
    });

    clientWs.on('close', () => {
      closed = true;
      if (session) {
        try {
          session.close();
        } catch {
          // ignore close errors
        }
        session = null;
      }
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Mehel server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
