import type { AudioCue, NarrationStatus } from '../../types/audio';
import { AUDIO_CONFIG } from './audioConfig';

export interface NarrationCallbacks {
  onStatusChange?: (status: NarrationStatus, cueKey: string | null) => void;
  onFailed?: (cueKey: string) => void;
}

class NarrationService {
  private currentAudio: HTMLAudioElement | null = null;
  private activeCueKey: string | null = null;
  private status: NarrationStatus = 'idle';
  private playbackToken = 0;
  private failedPaths = new Set<string>();

  public isCuePlayable(cue: AudioCue | undefined): boolean {
    if (!cue) return false;
    if (AUDIO_CONFIG.narrationMode !== 'mp3') {
      return false;
    }
    return Boolean(cue.file && cue.ready && !this.failedPaths.has(cue.file));
  }

  public getStatus(): NarrationStatus {
    return this.status;
  }

  public getActiveCueKey(): string | null {
    return this.activeCueKey;
  }

  public toggleOrPlay(
    cue: AudioCue | undefined,
    callbacks?: NarrationCallbacks,
  ): NarrationStatus {
    if (!cue || !this.isCuePlayable(cue)) {
      this.stop(callbacks);
      if (import.meta.env.DEV && cue) {
        console.debug(
          `[Audio Placeholder] Narasi "${cue.key}" belum tersedia (${cue.file}).`,
        );
      }
      return 'unavailable';
    }

    // Jika cue yang sama sedang diputar, jeda terlebih dahulu
    if (
      this.activeCueKey === cue.key &&
      this.currentAudio &&
      this.status === 'playing'
    ) {
      this.pause(callbacks);
      return 'paused';
    }

    // Jika cue yang sama sedang dijeda, lanjutkan pemutaran
    if (
      this.activeCueKey === cue.key &&
      this.currentAudio &&
      this.status === 'paused'
    ) {
      this.resume(callbacks);
      return 'playing';
    }

    // Mulai cue baru melalui HTML Audio API
    this.stop();
    const token = this.playbackToken;
    const src = `${AUDIO_CONFIG.basePath}${cue.file}`;

    try {
      const audio = new Audio(src);
      audio.preload = 'auto';
      this.currentAudio = audio;
      this.activeCueKey = cue.key;

      const finishToIdle = () => {
        if (token !== this.playbackToken) return;
        this.cleanupAudioElement();
        this.status = 'idle';
        this.activeCueKey = null;
        callbacks?.onStatusChange?.('idle', null);
      };

      audio.onplay = () => {
        if (token !== this.playbackToken) return;
        this.status = 'playing';
        callbacks?.onStatusChange?.('playing', cue.key);
      };

      audio.onpause = () => {
        if (token !== this.playbackToken || audio.ended) return;
        if (this.status === 'playing') {
          this.status = 'paused';
          callbacks?.onStatusChange?.('paused', cue.key);
        }
      };

      audio.onended = finishToIdle;

      audio.onerror = () => {
        if (token !== this.playbackToken) return;
        this.failedPaths.add(cue.file);
        if (import.meta.env.DEV) {
          console.debug(`[Audio] Gagal memuat MP3: ${src}`);
        }
        this.cleanupAudioElement();
        this.status = 'idle';
        this.activeCueKey = null;
        callbacks?.onFailed?.(cue.key);
        callbacks?.onStatusChange?.('idle', null);
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err: unknown) => {
          if (token !== this.playbackToken) return;
          const isAutoplayBlocked =
            err instanceof DOMException && err.name === 'NotAllowedError';
          if (!isAutoplayBlocked) {
            this.failedPaths.add(cue.file);
            callbacks?.onFailed?.(cue.key);
          }
          finishToIdle();
        });
      }

      return 'playing';
    } catch {
      this.cleanupAudioElement();
      this.status = 'idle';
      this.activeCueKey = null;
      callbacks?.onStatusChange?.('idle', null);
      return 'unavailable';
    }
  }

  public pause(callbacks?: NarrationCallbacks): void {
    if (!this.currentAudio || this.status !== 'playing') return;
    try {
      this.status = 'paused';
      this.currentAudio.pause();
      callbacks?.onStatusChange?.('paused', this.activeCueKey);
    } catch {
      this.stop(callbacks);
    }
  }

  public resume(callbacks?: NarrationCallbacks): void {
    if (!this.currentAudio || this.status !== 'paused') return;
    const token = this.playbackToken;
    try {
      const playPromise = this.currentAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (token !== this.playbackToken) return;
          this.stop(callbacks);
        });
      }
    } catch {
      this.stop(callbacks);
    }
  }

  public stop(callbacks?: NarrationCallbacks): void {
    this.playbackToken += 1;
    this.cleanupAudioElement();
    this.status = 'idle';
    this.activeCueKey = null;
    callbacks?.onStatusChange?.('idle', null);
  }

  private cleanupAudioElement(): void {
    if (!this.currentAudio) return;
    try {
      this.currentAudio.onplay = null;
      this.currentAudio.onpause = null;
      this.currentAudio.onended = null;
      this.currentAudio.onerror = null;
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio.removeAttribute('src');
      this.currentAudio.load();
    } catch {
      // Abaikan error cleanup media element
    }
    this.currentAudio = null;
  }
}

export const narrationService = new NarrationService();
