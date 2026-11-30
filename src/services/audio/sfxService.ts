import type { SfxId } from '../../types/audio';

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

interface NoteStep {
  freq: number;
  delay: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
}

const SFX_PATTERNS: Record<SfxId, NoteStep[]> = {
  pop: [{ freq: 784, delay: 0, duration: 0.08, type: 'triangle', gain: 0.08 }],
  next: [
    { freq: 523.25, delay: 0, duration: 0.08, type: 'triangle', gain: 0.08 },
    { freq: 659.25, delay: 0.07, duration: 0.09, type: 'triangle', gain: 0.08 },
  ],
  back: [
    { freq: 659.25, delay: 0, duration: 0.08, type: 'triangle', gain: 0.07 },
    { freq: 523.25, delay: 0.07, duration: 0.09, type: 'triangle', gain: 0.07 },
  ],
  correct: [
    { freq: 523.25, delay: 0, duration: 0.12, type: 'sine', gain: 0.09 },
    { freq: 659.25, delay: 0.1, duration: 0.12, type: 'sine', gain: 0.09 },
    { freq: 783.99, delay: 0.2, duration: 0.22, type: 'sine', gain: 0.1 },
  ],
  gentleTry: [
    { freq: 329.63, delay: 0, duration: 0.12, type: 'sine', gain: 0.07 },
    { freq: 293.66, delay: 0.13, duration: 0.14, type: 'sine', gain: 0.07 },
  ],
  fanfare: [
    { freq: 523.25, delay: 0, duration: 0.12, type: 'triangle', gain: 0.08 },
    { freq: 659.25, delay: 0.12, duration: 0.12, type: 'triangle', gain: 0.08 },
    { freq: 783.99, delay: 0.24, duration: 0.14, type: 'triangle', gain: 0.09 },
    { freq: 1046.5, delay: 0.36, duration: 0.28, type: 'sine', gain: 0.1 },
  ],
  kupu: [
    { freq: 880, delay: 0, duration: 0.06, type: 'sine', gain: 0.07 },
    { freq: 1046.5, delay: 0.06, duration: 0.06, type: 'sine', gain: 0.07 },
    { freq: 1318.5, delay: 0.12, duration: 0.12, type: 'sine', gain: 0.07 },
  ],
  lebah: [
    { freq: 392, delay: 0, duration: 0.06, type: 'triangle', gain: 0.06 },
    { freq: 440, delay: 0.06, duration: 0.06, type: 'triangle', gain: 0.06 },
    { freq: 392, delay: 0.12, duration: 0.06, type: 'triangle', gain: 0.06 },
    { freq: 440, delay: 0.18, duration: 0.08, type: 'triangle', gain: 0.06 },
  ],
  semut: [
    { freq: 587.33, delay: 0, duration: 0.05, type: 'triangle', gain: 0.07 },
    { freq: 659.25, delay: 0.06, duration: 0.05, type: 'triangle', gain: 0.07 },
    { freq: 587.33, delay: 0.12, duration: 0.05, type: 'triangle', gain: 0.07 },
    { freq: 698.46, delay: 0.18, duration: 0.07, type: 'triangle', gain: 0.07 },
  ],
  kepik: [
    { freq: 698.46, delay: 0, duration: 0.08, type: 'sine', gain: 0.08 },
    { freq: 880, delay: 0.08, duration: 0.11, type: 'sine', gain: 0.08 },
  ],
  ulat: [
    { freq: 523.25, delay: 0, duration: 0.08, type: 'sine', gain: 0.07 },
    { freq: 587.33, delay: 0.09, duration: 0.08, type: 'sine', gain: 0.07 },
    { freq: 659.25, delay: 0.18, duration: 0.12, type: 'sine', gain: 0.07 },
  ],
};

/**
 * Layanan efek suara ringan berbasis Web Audio API (tanpa dependensi eksternal).
 * Hanya berjalan saat ada interaksi langsung dari pengguna.
 */
class SfxService {
  private audioCtx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.audioCtx) return this.audioCtx;
    const AudioCtx =
      window.AudioContext ?? (window as WebkitAudioWindow).webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      this.audioCtx = new AudioCtx();
      return this.audioCtx;
    } catch {
      return null;
    }
  }

  public play(sfxId: SfxId): void {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const notes = SFX_PATTERNS[sfxId];
      const now = ctx.currentTime;

      for (const note of notes) {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const startAt = now + note.delay;
        const endAt = startAt + note.duration;

        osc.type = note.type ?? 'sine';
        osc.frequency.setValueAtTime(note.freq, startAt);

        gainNode.gain.setValueAtTime(0.001, startAt);
        gainNode.gain.exponentialRampToValueAtTime(note.gain ?? 0.08, startAt + 0.015);
        gainNode.gain.exponentialRampToValueAtTime(0.001, endAt);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start(startAt);
        osc.stop(endAt + 0.01);
      }
    } catch {
      // Abaikan error Web Audio bila dibatasi browser
    }
  }
}

export const sfxService = new SfxService();
