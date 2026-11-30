import type { SfxId } from '../../types/audio';

/**
 * Fondasi layanan efek suara (SFX) yang terpisah dari narasi Bobo.
 * Pada tahap awal belum memasang engine audio eksternal; siap dihubungkan ke Tone.js
 * atau aset SFX lokal ketika tahap audio diaktifkan.
 */
class SfxService {
  public play(sfxId: SfxId): void {
    if (import.meta.env.DEV) {
      console.debug(`[SFX Placeholder] Trigger SFX: ${sfxId}`);
    }
  }
}

export const sfxService = new SfxService();
