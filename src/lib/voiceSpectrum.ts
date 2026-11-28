export interface VoiceSpectrumOptions {
  pitch?: number;
  rate?: number;
  volume?: number;
}

export interface SpectrumSnapshot {
  bins: Uint8Array;
  waveform: Uint8Array;
  rms: number;
  peak: number;
  active: boolean;
}

const OPEN_VOWELS = /[aāआअाा]/i;
const FRONT_VOWELS = /[eiīइईएऐिीेै]/i;
const ROUND_VOWELS = /[ouūउऊओऔुूोौ]/i;
const FRICATIVES = /[szfvhcशषसझचछजफह]/i;
const PAUSE_CHARS = /[,.;:!?।…\n]/;

/**
 * Web Audio API voice spectrum engine.
 * Synthesizes an expressive silent vocal-tract harmonic + formant signal
 * into a real Web Audio `AnalyserNode` synchronized with `SpeechSynthesisUtterance`
 * boundaries, pitch, rate, and Hindi/English phoneme energy.
 */
export class VoiceSpectrumEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private silentSink: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private fricativeGain: GainNode | null = null;
  private formant1: BiquadFilterNode | null = null;
  private formant2: BiquadFilterNode | null = null;
  private fricativeFilter: BiquadFilterNode | null = null;
  private f0Osc: OscillatorNode | null = null;
  private harmonicOsc: OscillatorNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;

  private freqBins: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(64));
  private timeSamples: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(128));

  private isSpeaking = false;
  private isPaused = false;
  private currentText = '';
  private speechStartMs = 0;
  private lastBoundaryMs = 0;
  private currentCharIndex = 0;
  private basePitchHz = 215;
  private speechRate = 0.9;
  private speechVolume = 1;
  private estimatedDurationMs = 2000;

  private ensureGraph(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      try {
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        analyser.minDecibels = -86;
        analyser.maxDecibels = -12;
        analyser.smoothingTimeConstant = 0.74;

        // Zero-gain sink connected to destination so the Web Audio rendering thread
        // continuously computes FFT data in AnalyserNode without adding speaker audio.
        const silentSink = ctx.createGain();
        silentSink.gain.value = 0;
        analyser.connect(silentSink);
        silentSink.connect(ctx.destination);

        // Vocal tract formants (F1 & F2)
        const formant1 = ctx.createBiquadFilter();
        formant1.type = 'bandpass';
        formant1.frequency.value = 620;
        formant1.Q.value = 2.2;

        const formant2 = ctx.createBiquadFilter();
        formant2.type = 'bandpass';
        formant2.frequency.value = 1650;
        formant2.Q.value = 2.8;

        const voiceGain = ctx.createGain();
        voiceGain.gain.value = 0;

        formant1.connect(voiceGain);
        formant2.connect(voiceGain);
        voiceGain.connect(analyser);

        // Glottal oscillators
        const f0Osc = ctx.createOscillator();
        f0Osc.type = 'sawtooth';
        f0Osc.frequency.value = this.basePitchHz;

        const harmonicOsc = ctx.createOscillator();
        harmonicOsc.type = 'triangle';
        harmonicOsc.frequency.value = this.basePitchHz * 2.01;

        const subOsc = ctx.createOscillator();
        subOsc.type = 'sine';
        subOsc.frequency.value = this.basePitchHz * 0.5;

        const f0Pre = ctx.createGain();
        f0Pre.gain.value = 0.55;
        const harmonicPre = ctx.createGain();
        harmonicPre.gain.value = 0.42;
        const subPre = ctx.createGain();
        subPre.gain.value = 0.35;

        f0Osc.connect(f0Pre);
        harmonicOsc.connect(harmonicPre);
        subOsc.connect(subPre);

        f0Pre.connect(formant1);
        f0Pre.connect(formant2);
        harmonicPre.connect(formant2);
        subPre.connect(formant1);

        // High-frequency fricative/consonant sibilance buffer
        const sampleRate = ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, sampleRate * 2, sampleRate);
        const channel = noiseBuffer.getChannelData(0);
        for (let i = 0; i < channel.length; i++) {
          channel[i] = Math.random() * 2 - 1;
        }
        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;

        const fricativeFilter = ctx.createBiquadFilter();
        fricativeFilter.type = 'bandpass';
        fricativeFilter.frequency.value = 4200;
        fricativeFilter.Q.value = 1.4;

        const fricativeGain = ctx.createGain();
        fricativeGain.gain.value = 0;

        noiseSource.connect(fricativeFilter);
        fricativeFilter.connect(fricativeGain);
        fricativeGain.connect(analyser);

        f0Osc.start();
        harmonicOsc.start();
        subOsc.start();
        noiseSource.start();

        this.ctx = ctx;
        this.analyser = analyser;
        this.silentSink = silentSink;
        this.voiceGain = voiceGain;
        this.fricativeGain = fricativeGain;
        this.formant1 = formant1;
        this.formant2 = formant2;
        this.fricativeFilter = fricativeFilter;
        this.f0Osc = f0Osc;
        this.harmonicOsc = harmonicOsc;
        this.subOsc = subOsc;
        this.noiseSource = noiseSource;
        this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
        this.timeSamples = new Uint8Array(new ArrayBuffer(analyser.fftSize));
      } catch {
        return false;
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore resume failure if not inside user gesture
      });
    }

    return true;
  }

  public prime(): void {
    this.ensureGraph();
  }

  public startSpeech(text: string, options: VoiceSpectrumOptions = {}): void {
    if (!this.ensureGraph() || !this.ctx) return;

    const pitch = options.pitch ?? 1.18;
    const rate = options.rate ?? 0.9;
    const volume = options.volume ?? 1.0;

    this.currentText = text;
    this.isSpeaking = true;
    this.isPaused = false;
    this.currentCharIndex = 0;
    this.speechStartMs = performance.now();
    this.lastBoundaryMs = this.speechStartMs;
    this.speechRate = Math.max(0.5, Math.min(1.8, rate));
    this.speechVolume = Math.max(0.25, Math.min(1.0, volume));
    this.basePitchHz = 185 * pitch;

    // Rough estimate for fallback cadence if browser omits boundary events
    const wordCount = Math.max(1, text.trim().split(/\s+/).length);
    this.estimatedDurationMs = Math.max(1000, (wordCount / (2.4 * this.speechRate)) * 1000);

    const now = this.ctx.currentTime;
    this.f0Osc?.frequency.setTargetAtTime(this.basePitchHz, now, 0.04);
    this.harmonicOsc?.frequency.setTargetAtTime(this.basePitchHz * 2.02, now, 0.04);
    this.subOsc?.frequency.setTargetAtTime(this.basePitchHz * 0.5, now, 0.04);
    this.voiceGain?.gain.setTargetAtTime(0.68 * this.speechVolume, now, 0.05);

    this.applyPhonemeTarget(text.slice(0, 6), 0);
  }

  public onBoundary(charIndex: number, charLength = 5): void {
    if (!this.isSpeaking || this.isPaused || !this.ctx) return;
    this.lastBoundaryMs = performance.now();
    this.currentCharIndex = Math.max(0, charIndex);

    const slice = this.currentText.slice(this.currentCharIndex, this.currentCharIndex + Math.max(3, charLength));
    const progress = this.currentText.length > 0 ? this.currentCharIndex / this.currentText.length : 0;
    this.applyPhonemeTarget(slice, progress);
  }

  public pauseSpeech(): void {
    if (!this.ctx) return;
    this.isPaused = true;
    const now = this.ctx.currentTime;
    this.voiceGain?.gain.setTargetAtTime(0, now, 0.04);
    this.fricativeGain?.gain.setTargetAtTime(0, now, 0.03);
  }

  public resumeSpeech(): void {
    if (!this.ctx || !this.isSpeaking) return;
    this.isPaused = false;
    this.lastBoundaryMs = performance.now();
    const now = this.ctx.currentTime;
    this.voiceGain?.gain.setTargetAtTime(0.65 * this.speechVolume, now, 0.05);
  }

  public stopSpeech(): void {
    this.isSpeaking = false;
    this.isPaused = false;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.voiceGain?.gain.setTargetAtTime(0, now, 0.06);
    this.fricativeGain?.gain.setTargetAtTime(0, now, 0.04);
  }

  private applyPhonemeTarget(segment: string, progress: number): void {
    if (!this.ctx || !this.formant1 || !this.formant2 || !this.voiceGain || !this.fricativeGain) return;
    const now = this.ctx.currentTime;

    const trimmed = segment.trim();
    const isPause = !trimmed || PAUSE_CHARS.test(segment[0] || '');

    if (isPause) {
      this.voiceGain.gain.setTargetAtTime(0.08 * this.speechVolume, now, 0.05);
      this.fricativeGain.gain.setTargetAtTime(0, now, 0.03);
      return;
    }

    // Formant targets shaped by Hindi/English vowel & consonant acoustics
    let f1 = 560;
    let f2 = 1580;
    let energy = 0.72;

    if (OPEN_VOWELS.test(segment)) {
      f1 = 780;
      f2 = 1280;
      energy = 0.88;
    } else if (FRONT_VOWELS.test(segment)) {
      f1 = 390;
      f2 = 2320;
      energy = 0.78;
    } else if (ROUND_VOWELS.test(segment)) {
      f1 = 430;
      f2 = 960;
      energy = 0.76;
    }

    // Add gentle natural intonation arc over sentence progress
    const prosodyWave = Math.sin(progress * Math.PI * 3.2) * 18 + (Math.random() - 0.5) * 14;
    const targetF0 = Math.max(130, this.basePitchHz + prosodyWave);

    this.f0Osc?.frequency.setTargetAtTime(targetF0, now, 0.045);
    this.harmonicOsc?.frequency.setTargetAtTime(targetF0 * 2.01, now, 0.045);
    this.subOsc?.frequency.setTargetAtTime(targetF0 * 0.5, now, 0.045);

    this.formant1.frequency.setTargetAtTime(f1 + (Math.random() - 0.5) * 70, now, 0.04);
    this.formant2.frequency.setTargetAtTime(f2 + (Math.random() - 0.5) * 140, now, 0.04);
    this.voiceGain.gain.setTargetAtTime(energy * this.speechVolume, now, 0.035);

    if (FRICATIVES.test(segment)) {
      this.fricativeFilter?.frequency.setTargetAtTime(3600 + Math.random() * 1400, now, 0.025);
      this.fricativeGain.gain.setTargetAtTime(0.32 * this.speechVolume, now, 0.02);
      this.fricativeGain.gain.setTargetAtTime(0.03 * this.speechVolume, now + 0.075, 0.035);
    } else {
      this.fricativeGain.gain.setTargetAtTime(0.04 * this.speechVolume, now, 0.04);
    }
  }

  /**
   * Keeps vocal modulation responsive even on TTS engines that emit sparse `onboundary` events.
   */
  public tick(): void {
    if (!this.isSpeaking || this.isPaused || !this.ctx) return;

    const nowMs = performance.now();
    const sinceBoundary = nowMs - this.lastBoundaryMs;

    if (sinceBoundary > 170) {
      const elapsed = nowMs - this.speechStartMs;
      const progress = Math.min(1, elapsed / this.estimatedDurationMs);
      const fallbackIdx = Math.min(
        Math.max(0, this.currentText.length - 1),
        Math.floor(progress * this.currentText.length)
      );
      const segment = this.currentText.slice(fallbackIdx, fallbackIdx + 4);

      // Natural syllable cadence (~4.8 syllables/sec scaled by speechRate)
      const syllablePulse = 0.55 + 0.45 * Math.sin((elapsed / 1000) * Math.PI * 2 * (2.4 * this.speechRate));
      this.applyPhonemeTarget(segment, progress);
      if (this.voiceGain && !PAUSE_CHARS.test(segment[0] || '')) {
        this.voiceGain.gain.setTargetAtTime(
          (0.35 + 0.5 * Math.max(0, syllablePulse)) * this.speechVolume,
          this.ctx.currentTime,
          0.03
        );
      }
      this.lastBoundaryMs = nowMs - 40;
    }
  }

  public getSnapshot(): SpectrumSnapshot {
    if (!this.analyser) {
      return {
        bins: this.freqBins,
        waveform: this.timeSamples,
        rms: 0,
        peak: 0,
        active: false,
      };
    }

    this.analyser.getByteFrequencyData(this.freqBins);
    this.analyser.getByteTimeDomainData(this.timeSamples);

    let sumSquares = 0;
    let peak = 0;
    for (let i = 0; i < this.freqBins.length; i++) {
      const norm = this.freqBins[i] / 255;
      sumSquares += norm * norm;
      if (norm > peak) peak = norm;
    }
    const rms = Math.sqrt(sumSquares / this.freqBins.length);

    return {
      bins: this.freqBins,
      waveform: this.timeSamples,
      rms,
      peak,
      active: this.isSpeaking && !this.isPaused,
    };
  }

  public dispose(): void {
    this.stopSpeech();
    try {
      this.f0Osc?.stop();
      this.harmonicOsc?.stop();
      this.subOsc?.stop();
      this.noiseSource?.stop();
      this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.ctx = null;
    this.analyser = null;
    this.silentSink = null;
    this.voiceGain = null;
    this.fricativeGain = null;
  }
}
