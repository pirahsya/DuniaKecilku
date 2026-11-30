import { AUDIO_CONFIG } from './audioConfig';

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/** melodi kotak musik pentatonik lembut (C Major) */
const BGM_MELODY_HZ: Array<number | null> = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  880.0, // A5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  null,
];

/**
 * Layanan musik latar (BGM) opsional berbasis Web Audio API.
 * - Default nonaktif (false), tidak pernah autoplay.
 * - Volume otomatis diturunkan (ducking) saat narasi Bobo diputar.
 * - Otomatis dijeda saat aktivitas nyata/offline atau aktivitas fokus.
 */
class BgmService {
  private enabled = false;
  private ducked = false;
  private focusPaused = false;
  private tabHidden = false;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isDucked(): boolean {
    return this.ducked;
  }

  public isFocusPaused(): boolean {
    return this.focusPaused;
  }

  public setEnabled(nextEnabled: boolean): boolean {
    this.enabled = nextEnabled;
    this.syncPlayback();
    return this.enabled;
  }

  public setDucked(ducked: boolean): void {
    this.ducked = ducked;
    this.applyGain();
  }

  public setFocusPaused(paused: boolean): void {
    this.focusPaused = paused;
    this.syncPlayback();
  }

  public setTabHidden(hidden: boolean): void {
    this.tabHidden = hidden;
    this.syncPlayback();
  }

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (!this.audioCtx) {
      const AudioCtx =
        window.AudioContext ?? (window as WebkitAudioWindow).webkitAudioContext;
      if (!AudioCtx) return false;
      try {
        this.audioCtx = new AudioCtx();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.setValueAtTime(
          this.getTargetGain(),
          this.audioCtx.currentTime,
        );
        this.masterGain.connect(this.audioCtx.destination);
      } catch {
        return false;
      }
    }
    return true;
  }

  private getTargetGain(): number {
    return this.ducked ? AUDIO_CONFIG.bgmGainDucked : AUDIO_CONFIG.bgmGainNormal;
  }

  private applyGain(): void {
    if (!this.audioCtx || !this.masterGain) return;
    try {
      const now = this.audioCtx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(
        this.getTargetGain(),
        now,
        this.ducked ? 0.08 : 0.2,
      );
    } catch {
      // Abaikan error Web Audio
    }
  }

  private syncPlayback(): void {
    const shouldPlay = this.enabled && !this.focusPaused && !this.tabHidden;
    if (shouldPlay) {
      this.startLoop();
    } else {
      this.stopLoop();
    }
  }

  private startLoop(): void {
    if (this.loopTimer !== null) return;
    if (!this.ensureContext() || !this.audioCtx) return;

    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    this.applyGain();

    this.loopTimer = window.setInterval(() => {
      this.playNextNote();
    }, 620);
  }

  private stopLoop(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private playNextNote(): void {
    if (
      !this.audioCtx ||
      !this.masterGain ||
      !this.enabled ||
      this.focusPaused ||
      this.tabHidden
    ) {
      return;
    }
    const freq = BGM_MELODY_HZ[this.stepIndex % BGM_MELODY_HZ.length];
    this.stepIndex += 1;
    if (!freq) return;

    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const noteGain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(1, now + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.5);
    } catch {
      // Abaikan error note Web Audio
    }
  }
}

export const bgmService = new BgmService();
