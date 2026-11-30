import type { AudioCue } from '../../types/audio';
import { AUDIO_CONFIG } from './audioConfig';

export interface NarrationCallbacks {
  onStart?: (cueKey: string) => void;
  onEnd?: () => void;
}

class NarrationService {
  private currentAudio: HTMLAudioElement | null = null;
  private playbackToken = 0;
  private failedPaths = new Set<string>();

  public isCuePlayable(cue: AudioCue | undefined): boolean {
    if (!cue) return false;
    if (AUDIO_CONFIG.narrationMode !== 'mp3') {
      return false;
    }
    return Boolean(cue.file && cue.ready && !this.failedPaths.has(cue.file));
  }

  public play(cue: AudioCue | undefined, callbacks?: NarrationCallbacks): boolean {
    this.stop();
    if (!cue || !this.isCuePlayable(cue)) {
      if (import.meta.env.DEV && cue) {
        console.debug(
          `[Audio Placeholder] Narasi "${cue.key}" belum tersedia (${cue.file}).`,
        );
      }
      return false;
    }

    const token = this.playbackToken;
    const src = `${AUDIO_CONFIG.basePath}${cue.file}`;

    try {
      const audio = new Audio(src);
      audio.preload = 'auto';
      this.currentAudio = audio;

      const finish = () => {
        if (token !== this.playbackToken) return;
        this.cleanupAudioElement();
        callbacks?.onEnd?.();
      };

      audio.onplay = () => {
        if (token !== this.playbackToken) return;
        callbacks?.onStart?.(cue.key);
      };

      audio.onended = finish;

      audio.onerror = () => {
        if (token !== this.playbackToken) return;
        this.failedPaths.add(cue.file);
        if (import.meta.env.DEV) {
          console.debug(`[Audio] Gagal memuat MP3: ${src}`);
        }
        finish();
      };

      const playResult = audio.play();
      if (playResult && typeof playResult.catch === 'function') {
        playResult.catch(() => {
          if (token !== this.playbackToken) return;
          finish();
        });
      }

      return true;
    } catch {
      this.cleanupAudioElement();
      return false;
    }
  }

  public stop(): void {
    this.playbackToken += 1;
    this.cleanupAudioElement();
  }

  private cleanupAudioElement(): void {
    if (!this.currentAudio) return;
    try {
      this.currentAudio.onplay = null;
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
