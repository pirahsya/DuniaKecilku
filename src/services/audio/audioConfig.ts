import type { NarrationMode } from '../../types/audio';

export const AUDIO_CONFIG = {
  /** Base path aset audio lokal di bawah folder public/ */
  basePath: `${import.meta.env.BASE_URL}assets/audio/`,
  /**
   * Mode aktif saat ini: 'placeholder' karena file MP3 belum tersedia.
   * Ubah ke 'mp3' ketika aset audio rekaman Bobo sudah siap di public/assets/audio/.
   */
  narrationMode: 'placeholder' as NarrationMode,
  /** Gain BGM normal dan saat dikecilkan otomatis selama narasi aktif */
  bgmGainNormal: 0.04,
  bgmGainDucked: 0.012,
  /** Profil karakter suara Bobo untuk referensi produksi audio berikutnya */
  voiceProfile: {
    character: 'Bobo (pendamping perempuan dewasa yang hangat & bersahabat)',
    lang: 'id-ID',
    speakingStyle: 'Artikulasi jelas, tempo natural agak pelan, ramah anak PAUD',
  },
} as const;
