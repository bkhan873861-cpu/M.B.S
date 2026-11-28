import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX, Square } from 'lucide-react';
import { VoiceSpectrumEngine } from '../lib/voiceSpectrum';

interface HeaderVoiceSpectrumProps {
  engine: VoiceSpectrumEngine;
  isSpeaking: boolean;
  speechEnabled: boolean;
  loveMeter: number;
  avatarHaloRef?: React.RefObject<HTMLDivElement | null>;
  onAction: () => void;
}

const BAR_COUNT = 32;

export default function HeaderVoiceSpectrum({
  engine,
  isSpeaking,
  speechEnabled,
  loveMeter,
  avatarHaloRef,
  onAction,
}: HeaderVoiceSpectrumProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const smoothedBarsRef = useRef<Float32Array>(new Float32Array(BAR_COUNT));
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let running = true;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncCanvasSize())
        : null;
    resizeObserver?.observe(canvas);

    const drawFrame = () => {
      if (!running) return;

      engine.tick();
      const { bins, waveform, rms } = engine.getSnapshot();

      const rect = canvas.getBoundingClientRect();
      const width = rect.width || 300;
      const height = rect.height || 28;

      ctx.clearRect(0, 0, width, height);

      // Update Muskan's avatar vocal aura ring at 60fps without React re-renders
      if (avatarHaloRef?.current) {
        if (isSpeaking && !prefersReducedMotion) {
          const scale = 1 + Math.min(0.28, rms * 0.55);
          const opacity = Math.min(0.95, 0.28 + rms * 1.45);
          avatarHaloRef.current.style.transform = `scale(${scale.toFixed(3)})`;
          avatarHaloRef.current.style.opacity = opacity.toFixed(3);
        } else if (isSpeaking && prefersReducedMotion) {
          avatarHaloRef.current.style.transform = 'scale(1.1)';
          avatarHaloRef.current.style.opacity = '0.55';
        } else {
          avatarHaloRef.current.style.transform = 'scale(1)';
          avatarHaloRef.current.style.opacity = '0';
        }
      }

      phaseRef.current += isSpeaking ? 0.09 : 0.025;
      const centerY = height * 0.56;
      const smoothed = smoothedBarsRef.current;

      // Mirror spectrum around center for a balanced, organic vocal silhouette
      const halfCount = BAR_COUNT / 2;
      let totalEnergy = 0;

      for (let i = 0; i < BAR_COUNT; i++) {
        // Map symmetric distance from center -> low/mid bins in center, higher harmonics toward edges
        const distFromCenter = Math.abs(i - (BAR_COUNT - 1) / 2) / halfCount;
        const binIndex = Math.min(
          bins.length - 1,
          Math.floor(Math.pow(distFromCenter, 1.15) * (bins.length * 0.72))
        );
        const raw = bins[binIndex] / 255;

        let target = 0;
        if (isSpeaking) {
          if (prefersReducedMotion) {
            target = 0.25 + 0.35 * (1 - distFromCenter * 0.5);
          } else {
            // Boost speech presence softly while preserving genuine AnalyserNode dynamics
            const centerWeight = 1 - distFromCenter * 0.35;
            target = Math.min(1, raw * 1.35 * centerWeight + (rms > 0.02 ? 0.06 : 0));
          }
        } else if (speechEnabled && !prefersReducedMotion) {
          // Whisper-quiet idle breathing curve when voice is armed
          target = 0.06 + 0.03 * Math.sin(phaseRef.current + i * 0.42);
        } else {
          target = 0.04;
        }

        const lerpFactor = target > smoothed[i] ? 0.42 : 0.18;
        smoothed[i] += (target - smoothed[i]) * lerpFactor;
        totalEnergy += smoothed[i];
      }

      // Draw subtle harmonic waveform ribbon across the background when speaking
      if (isSpeaking && !prefersReducedMotion && waveform.length > 0) {
        ctx.save();
        ctx.beginPath();
        const step = width / (waveform.length - 1);
        for (let i = 0; i < waveform.length; i++) {
          const sample = (waveform[i] - 128) / 128;
          const x = i * step;
          const y = centerY + sample * (height * 0.38);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255, 241, 242, 0.35)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }

      // Draw mirrored rounded frequency bars
      const gap = 3;
      const barWidth = Math.max(2, (width - gap * (BAR_COUNT - 1)) / BAR_COUNT);
      const maxBarHeight = height - 4;

      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      if (loveMeter > 80) {
        gradient.addColorStop(0, 'rgba(253, 230, 138, 0.75)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.98)');
        gradient.addColorStop(1, 'rgba(253, 230, 138, 0.75)');
      } else {
        gradient.addColorStop(0, 'rgba(251, 207, 232, 0.7)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.96)');
        gradient.addColorStop(1, 'rgba(251, 207, 232, 0.7)');
      }

      ctx.fillStyle = isSpeaking
        ? gradient
        : speechEnabled
          ? 'rgba(255, 255, 255, 0.38)'
          : 'rgba(255, 255, 255, 0.2)';

      for (let i = 0; i < BAR_COUNT; i++) {
        const x = i * (barWidth + gap);
        const h = Math.max(2.5, smoothed[i] * maxBarHeight);
        const y = centerY - h / 2;
        const radius = Math.min(barWidth / 2, h / 2);

        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, h, radius);
        ctx.fill();
      }

      // Keep running while speaking, armed, or decaying back to rest
      if (isSpeaking || speechEnabled || totalEnergy / BAR_COUNT > 0.045) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      if (avatarHaloRef?.current) {
        avatarHaloRef.current.style.transform = 'scale(1)';
        avatarHaloRef.current.style.opacity = '0';
      }
    };
  }, [engine, isSpeaking, speechEnabled, loveMeter, avatarHaloRef]);

  const statusLabel = isSpeaking
    ? 'बोल रही हूँ'
    : speechEnabled
      ? 'आवाज़ स्पेक्ट्रम तैयार'
      : 'आवाज़ बंद है';

  const actionHint = isSpeaking
    ? 'रोकें'
    : speechEnabled
      ? 'सुनें'
      : 'चालू करें';

  return (
    <button
      type="button"
      onClick={onAction}
      aria-label={
        isSpeaking
          ? 'मुस्कान बोल रही है — आवाज़ रोकने के लिए दबाएं'
          : speechEnabled
            ? 'मुस्कान की आवाज़ सुनने के लिए दबाएं'
            : 'मुस्कान की आवाज़ और स्पेक्ट्रम चालू करने के लिए दबाएं'
      }
      title={
        isSpeaking
          ? 'आवाज़ रोकने के लिए क्लिक करें'
          : speechEnabled
            ? 'मुस्कान की आवाज़ टेस्ट करें'
            : 'आवाज़ चालू करें'
      }
      className="group w-full mt-2.5 pt-2 border-t border-white/15 flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-xl px-2 py-1 hover:bg-white/10 transition-colors"
    >
      <span className="flex items-center gap-1.5 text-[11px] font-medium text-pink-50/95 whitespace-nowrap shrink-0">
        {isSpeaking ? (
          <Square className="w-3 h-3 fill-current text-amber-200 shrink-0" />
        ) : speechEnabled ? (
          <Volume2 className="w-3.5 h-3.5 text-pink-100 shrink-0" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-pink-200/75 shrink-0" />
        )}
        <span>{statusLabel}</span>
      </span>

      <div className="flex-1 min-w-0 h-7 relative flex items-center">
        <canvas
          ref={canvasRef}
          className="w-full h-7 block"
          aria-hidden="true"
        />
      </div>

      <span className="text-[10px] font-semibold text-pink-100/80 group-hover:text-white whitespace-nowrap shrink-0 transition-colors">
        {actionHint}
      </span>
    </button>
  );
}
