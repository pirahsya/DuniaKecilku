export type NarrationMode = 'placeholder' | 'mp3';

export type NarrationStatus = 'idle' | 'playing' | 'paused' | 'unavailable';

export type SfxId =
  | 'pop'
  | 'next'
  | 'back'
  | 'correct'
  | 'gentleTry'
  | 'fanfare'
  | 'kupu'
  | 'lebah'
  | 'semut'
  | 'kepik'
  | 'ulat';

export interface AudioCue {
  key: string;
  /** Path relatif di bawah public/assets/audio/, mis. "serangga/kupu.mp3" */
  file: string;
  /** Bernilai false selama file MP3 lokal belum tersedia */
  ready: boolean;
  /** Referensi naskah narasi Bobo untuk tahap produksi rekaman */
  transcript: string;
  /** Panduan intonasi untuk pengisi suara */
  tone: string;
}

export type AudioCueMap = Record<string, AudioCue>;

export interface AudioStateSnapshot {
  narrationMode: NarrationMode;
  narrationStatus: NarrationStatus;
  isSpeaking: boolean;
  activeCueKey: string | null;
  isBgmEnabled: boolean;
}
