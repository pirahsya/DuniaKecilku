import type { NarrationMode } from '../../types/audio';

export const AUDIO_CONFIG = {
  /** Base path aset audio lokal di bawah folder public/ */
  basePath: `${import.meta.env.BASE_URL}assets/audio/`,
  /**
   * Mode aktif saat ini: 'placeholder' karena file MP3 belum tersedia.
   * Ubah ke 'mp3' ketika aset audio rekaman Bobo sudah siap di public/assets/audio/.
   */
  narrationMode: 'placeholder' as NarrationMode,
  /** Volume BGM normal dan saat dikecilkan otomatis selama narasi aktif (dB) */
  bgmVolumeNormalDb: -22,
  bgmVolumeDuckedDb: -34,
  /** Profil karakter suara Bobo untuk referensi produksi audio berikutnya */
  voiceProfile: {
    character: 'Bobo (pendamping perempuan dewasa yang hangat & bersahabat)',
    lang: 'id-ID',
  },
} as const;
