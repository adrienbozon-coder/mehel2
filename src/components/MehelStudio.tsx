import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { Mic, MicOff, Phone, PhoneOff, Send, Volume2 } from 'lucide-react';
import { SUPPORTED_LANGUAGES, type SupportedLang } from '../data/adrienProfile';
import type { UiStrings } from '../data/translations';
import {
  base64Pcm24kToAudioBuffer,
  float32ToPcm16Base64,
  resampleFloat32,
} from '../utils/audioPcm';
import { VoiceVisualizer } from './VoiceVisualizer';

export type ConnectionState = 'idle' | 'connecting' | 'live';

interface TranscriptMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode: 'voice' | 'text';
}

interface VoiceOption {
  id: string;
  displayName?: string;
}

export interface MehelStudioHandle {
  toggleCall: () => void;
  startCall: () => void;
  stopCall: () => void;
}

interface MehelStudioProps {
  lang: SupportedLang;
  onLangChange: (lang: SupportedLang) => void;
  strings: UiStrings['studio'];
  onConnectionStateChange?: (state: ConnectionState) => void;
}

const FALLBACK_MALE_VOICES: VoiceOption[] = [
  { id: 'Charon', displayName: 'Charon' },
  { id: 'Fenrir', displayName: 'Fenrir' },
  { id: 'Orus', displayName: 'Orus' },
  { id: 'Puck', displayName: 'Puck' },
];

export const MehelStudio = forwardRef<MehelStudioHandle, MehelStudioProps>(
  function MehelStudio({ lang, onLangChange, strings, onConnectionStateChange }, ref) {
    const [status, setStatus] = useState<ConnectionState>('idle');
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [messages, setMessages] = useState<TranscriptMessage[]>([]);
    const [draft, setDraft] = useState('');
    const [isSendingText, setIsSendingText] = useState(false);
    const [voices, setVoices] = useState<VoiceOption[]>(FALLBACK_MALE_VOICES);
    const [selectedVoice, setSelectedVoice] = useState<string>('Charon');

    const [inputAnalyserState, setInputAnalyserState] = useState<AnalyserNode | null>(null);
    const [outputAnalyserState, setOutputAnalyserState] = useState<AnalyserNode | null>(null);

    const wsRef = useRef<WebSocket | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const inputCtxRef = useRef<AudioContext | null>(null);
    const outputCtxRef = useRef<AudioContext | null>(null);
    const outputAnalyserRef = useRef<AnalyserNode | null>(null);
    const processorRef = useRef<ScriptProcessorNode | null>(null);
    const nextStartTimeRef = useRef<number>(0);
    const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
    const isMutedRef = useRef<boolean>(false);
    const statusRef = useRef<ConnectionState>('idle');
    const langRef = useRef<SupportedLang>(lang);

    const activeUserVoiceIdRef = useRef<string | null>(null);
    const activeAssistantVoiceIdRef = useRef<string | null>(null);
    const transcriptEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      isMutedRef.current = isMuted;
    }, [isMuted]);

    useEffect(() => {
      statusRef.current = status;
      onConnectionStateChange?.(status);
    }, [status, onConnectionStateChange]);

    useEffect(() => {
      langRef.current = lang;
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ type: 'language', language: lang }));
      }
    }, [lang]);

    useEffect(() => {
      transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, [messages]);

    // Fetch verified male preset voices from server
    useEffect(() => {
      let cancelled = false;
      fetch('/api/voices')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (cancelled || !data || !Array.isArray(data.voices) || data.voices.length === 0) {
            return;
          }
          const mapped: VoiceOption[] = data.voices.slice(0, 8).map((v: { id: string; displayName?: string }) => ({
            id: v.id,
            displayName: v.displayName || v.id,
          }));
          const hasCharon = mapped.some((v) => v.id === 'Charon');
          if (!hasCharon) {
            mapped.unshift({ id: 'Charon', displayName: 'Charon' });
          }
          setVoices(mapped);
        })
        .catch(() => {
          // Keep curated male fallback voices quietly
        });
      return () => {
        cancelled = true;
      };
    }, []);

    const clearPlaybackQueue = useCallback(() => {
      for (const src of activeSourcesRef.current) {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // ignore already stopped
        }
      }
      activeSourcesRef.current.clear();
      if (outputCtxRef.current) {
        nextStartTimeRef.current = outputCtxRef.current.currentTime;
      } else {
        nextStartTimeRef.current = 0;
      }
      setIsSpeaking(false);
    }, []);

    const stopCall = useCallback(() => {
      clearPlaybackQueue();

      if (processorRef.current) {
        try {
          processorRef.current.disconnect();
        } catch {
          // ignore
        }
        processorRef.current = null;
      }

      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
        streamRef.current = null;
      }

      if (inputCtxRef.current) {
        inputCtxRef.current.close().catch(() => {});
        inputCtxRef.current = null;
      }

      if (outputCtxRef.current) {
        outputCtxRef.current.close().catch(() => {});
        outputCtxRef.current = null;
      }

      outputAnalyserRef.current = null;
      setInputAnalyserState(null);
      setOutputAnalyserState(null);

      if (wsRef.current) {
        try {
          wsRef.current.close();
        } catch {
          // ignore
        }
        wsRef.current = null;
      }

      activeUserVoiceIdRef.current = null;
      activeAssistantVoiceIdRef.current = null;
      setIsMuted(false);
      setIsSpeaking(false);
      setStatus('idle');
    }, [clearPlaybackQueue]);

    useEffect(() => {
      return () => {
        stopCall();
      };
    }, [stopCall]);

    const appendOrUpdateVoiceTranscript = useCallback(
      (role: 'user' | 'assistant', chunk: string) => {
        const clean = chunk;
        if (!clean) return;

        if (role === 'user') {
          activeAssistantVoiceIdRef.current = null;
          setMessages((prev) => {
            const targetId = activeUserVoiceIdRef.current;
            if (targetId) {
              return prev.map((m) =>
                m.id === targetId ? { ...m, text: m.text + clean } : m
              );
            }
            const newId = `u-voice-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            activeUserVoiceIdRef.current = newId;
            return [...prev, { id: newId, role: 'user', text: clean, mode: 'voice' }];
          });
        } else {
          activeUserVoiceIdRef.current = null;
          setMessages((prev) => {
            const targetId = activeAssistantVoiceIdRef.current;
            if (targetId) {
              return prev.map((m) =>
                m.id === targetId ? { ...m, text: m.text + clean } : m
              );
            }
            const newId = `a-voice-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            activeAssistantVoiceIdRef.current = newId;
            return [
              ...prev,
              { id: newId, role: 'assistant', text: clean, mode: 'voice' },
            ];
          });
        }
      },
      []
    );

    const scheduleOutputPcm = useCallback((base64Data: string) => {
      const outputCtx = outputCtxRef.current;
      const analyser = outputAnalyserRef.current;
      if (!outputCtx || !analyser) return;

      if (outputCtx.state === 'suspended') {
        outputCtx.resume().catch(() => {});
      }

      const audioBuffer = base64Pcm24kToAudioBuffer(outputCtx, base64Data);
      const source = outputCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(analyser);

      const startAt = Math.max(outputCtx.currentTime, nextStartTimeRef.current);
      source.start(startAt);
      nextStartTimeRef.current = startAt + audioBuffer.duration;

      activeSourcesRef.current.add(source);
      setIsSpeaking(true);

      source.onended = () => {
        activeSourcesRef.current.delete(source);
        if (activeSourcesRef.current.size === 0) {
          setIsSpeaking(false);
        }
      };
    }, []);

    const startCall = useCallback(async () => {
      if (statusRef.current !== 'idle') return;
      setErrorMsg(null);
      setStatus('connecting');

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        streamRef.current = stream;

        const inputCtx = new AudioContext({ sampleRate: 16000 });
        inputCtxRef.current = inputCtx;
        if (inputCtx.state === 'suspended') {
          await inputCtx.resume();
        }

        const outputCtx = new AudioContext({ sampleRate: 24000 });
        outputCtxRef.current = outputCtx;
        if (outputCtx.state === 'suspended') {
          await outputCtx.resume();
        }
        nextStartTimeRef.current = outputCtx.currentTime;

        const outAnalyser = outputCtx.createAnalyser();
        outAnalyser.fftSize = 128;
        outAnalyser.connect(outputCtx.destination);
        outputAnalyserRef.current = outAnalyser;
        setOutputAnalyserState(outAnalyser);

        const inAnalyser = inputCtx.createAnalyser();
        inAnalyser.fftSize = 128;
        setInputAnalyserState(inAnalyser);

        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}/live?lang=${langRef.current}&voice=${encodeURIComponent(selectedVoice)}`;
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onmessage = (event) => {
          try {
            const msg = JSON.parse(event.data) as {
              type?: string;
              data?: string;
              text?: string;
              message?: string;
            };

            if (msg.type === 'ready') {
              setStatus('live');
            } else if (msg.type === 'audio' && msg.data) {
              scheduleOutputPcm(msg.data);
            } else if (msg.type === 'inputTranscript' && msg.text) {
              appendOrUpdateVoiceTranscript('user', msg.text);
            } else if (msg.type === 'outputTranscript' && msg.text) {
              appendOrUpdateVoiceTranscript('assistant', msg.text);
            } else if (msg.type === 'interrupted') {
              clearPlaybackQueue();
              activeAssistantVoiceIdRef.current = null;
            } else if (msg.type === 'turnComplete') {
              activeUserVoiceIdRef.current = null;
              activeAssistantVoiceIdRef.current = null;
            } else if (msg.type === 'error') {
              setErrorMsg(msg.message || 'Live session error.');
              stopCall();
            } else if (msg.type === 'closed') {
              stopCall();
            }
          } catch {
            // ignore malformed frame
          }
        };

        ws.onerror = () => {
          setErrorMsg('WebSocket connection error.');
          stopCall();
        };

        ws.onclose = () => {
          if (statusRef.current !== 'idle') {
            stopCall();
          }
        };

        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        // Zero-gain node keeps ScriptProcessor running without local mic echo
        const silentGain = inputCtx.createGain();
        silentGain.gain.value = 0;

        source.connect(inAnalyser);
        inAnalyser.connect(processor);
        processor.connect(silentGain);
        silentGain.connect(inputCtx.destination);

        processor.onaudioprocess = (e) => {
          if (isMutedRef.current) return;
          const activeWs = wsRef.current;
          if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;
          if (statusRef.current !== 'live') return;

          const rawChannel = e.inputBuffer.getChannelData(0);
          const resampled = resampleFloat32(rawChannel, inputCtx.sampleRate, 16000);
          const base64Audio = float32ToPcm16Base64(resampled);
          activeWs.send(JSON.stringify({ type: 'audio', data: base64Audio }));
        };
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Microphone permission or audio initialization failed.';
        setErrorMsg(message);
        stopCall();
      }
    }, [
      appendOrUpdateVoiceTranscript,
      clearPlaybackQueue,
      scheduleOutputPcm,
      selectedVoice,
      stopCall,
    ]);

    const toggleCall = useCallback(() => {
      if (statusRef.current === 'idle') {
        startCall();
      } else {
        stopCall();
      }
    }, [startCall, stopCall]);

    useImperativeHandle(
      ref,
      () => ({
        toggleCall,
        startCall,
        stopCall,
      }),
      [toggleCall, startCall, stopCall]
    );

    const sendTextQuestion = useCallback(
      async (questionText: string) => {
        const trimmed = questionText.trim();
        if (!trimmed || isSendingText) return;
        setErrorMsg(null);
        setDraft('');

        const userMsg: TranscriptMessage = {
          id: `u-text-${Date.now()}`,
          role: 'user',
          text: trimmed,
          mode: statusRef.current === 'live' ? 'voice' : 'text',
        };

        if (statusRef.current === 'live' && wsRef.current?.readyState === WebSocket.OPEN) {
          activeUserVoiceIdRef.current = null;
          activeAssistantVoiceIdRef.current = null;
          setMessages((prev) => [...prev, userMsg]);
          wsRef.current.send(JSON.stringify({ type: 'text', text: trimmed }));
          return;
        }

        const nextHistory = [...messages, userMsg];
        setMessages(nextHistory);
        setIsSendingText(true);

        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              language: langRef.current,
              messages: nextHistory.map((m) => ({
                role: m.role,
                text: m.text,
              })),
            }),
          });

          const data = (await response.json()) as { reply?: string; error?: string };
          if (!response.ok) {
            throw new Error(data.error || 'Failed to get response from Mehel.');
          }

          setMessages((prev) => [
            ...prev,
            {
              id: `a-text-${Date.now()}`,
              role: 'assistant',
              text: data.reply || '',
              mode: 'text',
            },
          ]);
        } catch (err) {
          setErrorMsg(err instanceof Error ? err.message : 'Unable to send message.');
        } finally {
          setIsSendingText(false);
        }
      },
      [isSendingText, messages]
    );

    const handleFormSubmit = (e: FormEvent) => {
      e.preventDefault();
      sendTextQuestion(draft);
    };

    const statusText =
      status === 'connecting'
        ? strings.statusConnecting
        : status === 'live'
          ? isSpeaking
            ? strings.statusSpeaking
            : strings.statusListening
          : strings.statusIdle;

    return (
      <div
        id="assistant"
        className="w-full h-full bg-white border border-[#E2E6E1] rounded-2xl p-5 sm:p-6 flex flex-col gap-5 shadow-[0_1px_2px_rgba(22,27,24,0.04)]"
      >
        {/* Studio Header & 5-Language Segmented Switcher */}
        <div className="flex flex-col gap-3 pb-4 border-b border-[#E2E6E1]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#161B18] tracking-tight">
                {strings.title}
              </h2>
              <p className="text-xs text-[#525B54] mt-0.5">{strings.subtitle}</p>
            </div>

            {/* Discreet Male Voice Selector */}
            <label className="inline-flex items-center gap-2 text-xs text-[#525B54]">
              <Volume2 className="w-3.5 h-3.5 text-[#5B3E8C]" />
              <span className="whitespace-nowrap">{strings.voiceLabel}</span>
              <select
                value={selectedVoice}
                disabled={status !== 'idle'}
                onChange={(e) => setSelectedVoice(e.target.value)}
                className="bg-[#F2F4F1] border border-[#E2E6E1] rounded-md px-2 py-1 text-xs font-medium text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#5B3E8C]/30 disabled:opacity-60"
              >
                {voices.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.displayName || v.id}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Segmented Language Control */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F1] rounded-lg w-fit"
            role="tablist"
            aria-label="Language selector"
          >
            {SUPPORTED_LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onLangChange(item.code)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#5B3E8C] shadow-xs border border-[#DCD3EC]'
                      : 'text-[#525B54] hover:text-[#161B18]'
                  }`}
                >
                  {item.nativeName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Voice Status + Waveform */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#525B54]">
              {status === 'live' && (
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isSpeaking ? 'bg-[#5B3E8C]' : 'bg-[#1B5E43]'
                  }`}
                  aria-hidden="true"
                />
              )}
              <span>{statusText}</span>
            </div>

            <div className="flex items-center gap-2">
              {status === 'live' && (
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    isMuted
                      ? 'bg-[#F3EFF9] border-[#DCD3EC] text-[#5B3E8C]'
                      : 'bg-white border-[#E2E6E1] text-[#161B18] hover:bg-[#F2F4F1]'
                  }`}
                >
                  {isMuted ? (
                    <>
                      <MicOff className="w-3.5 h-3.5" />
                      {strings.unmute}
                    </>
                  ) : (
                    <>
                      <Mic className="w-3.5 h-3.5" />
                      {strings.mute}
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={toggleCall}
                disabled={status === 'connecting'}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 ${
                  status === 'idle'
                    ? 'bg-[#1B5E43] text-white hover:bg-[#144833]'
                    : 'bg-[#5B3E8C] text-white hover:bg-[#493073]'
                }`}
              >
                {status === 'idle' ? (
                  <>
                    <Phone className="w-3.5 h-3.5" />
                    {strings.startCall}
                  </>
                ) : (
                  <>
                    <PhoneOff className="w-3.5 h-3.5" />
                    {strings.endCall}
                  </>
                )}
              </button>
            </div>
          </div>

          <VoiceVisualizer
            active={status === 'live'}
            speaking={isSpeaking}
            inputAnalyser={inputAnalyserState}
            outputAnalyser={outputAnalyserState}
          />
        </div>

        {/* Error Display (explicit, never hidden) */}
        {errorMsg && (
          <div
            role="alert"
            className="px-3.5 py-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]"
          >
            {errorMsg}
          </div>
        )}

        {/* Live Transcript / Chat Feed */}
        <div className="flex-1 min-h-[210px] max-h-[270px] overflow-y-auto rounded-xl bg-[#FAFAF8] border border-[#E2E6E1] p-4 flex flex-col gap-3">
          {messages.length === 0 ? (
            <p className="text-sm text-[#525B54] leading-relaxed my-auto text-center px-3">
              {strings.emptyTranscript}
            </p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-1 max-w-[90%] ${
                  msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <span className="text-[11px] font-medium text-[#525B54]">
                  {msg.role === 'user' ? strings.youLabel : strings.mehelLabel}
                </span>
                <div
                  className={`px-3.5 py-2.5 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#EAF2EE] text-[#161B18] border border-[#CFE2D8]'
                      : 'bg-white text-[#161B18] border border-[#DCD3EC]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}
          {isSendingText && (
            <div className="self-start text-xs text-[#5B3E8C] font-medium">
              {strings.mehelLabel}...
            </div>
          )}
          <div ref={transcriptEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[#525B54]">
            {strings.suggestionsLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {strings.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendTextQuestion(suggestion)}
                disabled={isSendingText}
                className="text-left text-xs px-3 py-1.5 rounded-lg bg-[#F3EFF9] hover:bg-[#EAE2F5] text-[#452D6D] border border-[#DCD3EC] transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Composer (works both standalone and mid-voice session) */}
        <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={strings.placeholder}
            className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-lg bg-[#FAFAF8] border border-[#E2E6E1] text-[#161B18] placeholder:text-[#78827A] focus:outline-none focus:ring-2 focus:ring-[#1B5E43]/25 focus:border-[#1B5E43]"
          />
          <button
            type="submit"
            disabled={!draft.trim() || isSendingText}
            aria-label={strings.send}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-lg bg-[#161B18] text-white hover:bg-[#2A332D] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{strings.send}</span>
          </button>
        </form>
      </div>
    );
  }
);
