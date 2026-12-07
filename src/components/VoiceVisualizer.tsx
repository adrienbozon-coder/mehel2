import { useEffect, useRef } from 'react';

interface VoiceVisualizerProps {
  active: boolean;
  speaking: boolean;
  inputAnalyser: AnalyserNode | null;
  outputAnalyser: AnalyserNode | null;
}

export function VoiceVisualizer({
  active,
  speaking,
  inputAnalyser,
  outputAnalyser,
}: VoiceVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const barCount = 44;
    const smoothed = new Float32Array(barCount);

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const analyser = speaking ? outputAnalyser : inputAnalyser;
      let freqData: Uint8Array<ArrayBuffer> | null = null;
      if (active && analyser) {
        freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
        analyser.getByteFrequencyData(freqData);
      }

      const gap = 4;
      const totalGap = gap * (barCount - 1);
      const barWidth = Math.max(2, (width - totalGap) / barCount);
      const centerY = height / 2;

      for (let i = 0; i < barCount; i++) {
        let target = 0.06;
        if (active && freqData) {
          const binIndex = Math.min(
            freqData.length - 1,
            Math.floor((i / barCount) * (freqData.length * 0.55))
          );
          const norm = freqData[binIndex] / 255;
          target = Math.max(0.08, norm);
        } else if (active) {
          target = 0.1;
        }

        smoothed[i] += (target - smoothed[i]) * 0.24;
        const barHeight = Math.max(3, smoothed[i] * (height - 10));
        const x = i * (barWidth + gap);
        const y = centerY - barHeight / 2;

        if (!active) {
          ctx.fillStyle = '#D5DBD4';
        } else if (speaking) {
          // Muted imperial violet when Mehel speaks
          ctx.fillStyle = i % 3 === 0 ? '#7456A8' : '#5B3E8C';
        } else {
          // Botanical emerald green when listening
          ctx.fillStyle = i % 4 === 0 ? '#267A58' : '#1B5E43';
        }

        const radius = Math.min(barWidth / 2, 3);
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, radius);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [active, speaking, inputAnalyser, outputAnalyser]);

  return (
    <div className="w-full h-16 rounded-xl bg-[#F2F4F1] border border-[#E2E6E1] px-4 flex items-center">
      <canvas
        ref={canvasRef}
        className="w-full h-12 block"
        aria-label="Audio waveform visualizer"
      />
    </div>
  );
}
