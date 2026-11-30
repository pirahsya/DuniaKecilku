import type { AudioCueMap, SfxId } from './audio';

export type ThemeAvailabilityStatus = 'active' | 'coming_soon';
export type ThemeApprovalStatus = 'pending_review' | 'approved';

export type IllustrationId =
  | 'insect_kupu'
  | 'insect_lebah'
  | 'insect_semut'
  | 'insect_kepik'
  | 'insect_ulat'
  | 'theme_serangga'
  | 'theme_tubuhku'
  | 'theme_hewan'
  | 'theme_makanan'
  | 'theme_rumah'
  | 'rw_banner'
  | 'rw_step_1'
  | 'rw_step_2'
  | 'rw_step_3'
  | 'rw_step_4'
  | 'clue_bunga'
  | 'clue_daun'
  | 'clue_tanah'
  | 'medal_gold'
  | 'theme_lingkungan'
  | 'theme_budaya'
  | 'self_tubuh'
  | 'self_berbeda'
  | 'self_bersih'
  | 'self_aman'
  | 'self_mandiri'
  | 'self_rw_banner'
  | 'self_rw_1'
  | 'self_rw_2'
  | 'self_rw_3'
  | 'self_rw_4'
  | 'clue_sabun'
  | 'clue_mainan'
  | 'clue_pendamping'
  | 'social_rumah_sekolah'
  | 'social_fasilitas'
  | 'social_sopan'
  | 'social_hewan'
  | 'social_sayang_hewan'
  | 'social_rw_banner'
  | 'social_rw_1'
  | 'social_rw_2'
  | 'social_rw_3'
  | 'social_rw_4'
  | 'clue_sampah'
  | 'clue_kucing'
  | 'clue_perpus'
  | 'culture_indonesia'
  | 'culture_pakaian'
  | 'culture_rumah_adat'
  | 'culture_musik'
  | 'culture_kuliner'
  | 'culture_rukun'
  | 'culture_rw_banner'
  | 'culture_rw_1'
  | 'culture_rw_2'
  | 'culture_rw_3'
  | 'culture_rw_4'
  | 'clue_peta'
  | 'clue_bambu'
  | 'clue_sajian'
  | 'food_bergizi'
  | 'food_buah_sayur'
  | 'food_sumber'
  | 'food_kebiasaan'
  | 'food_cuci_bersih'
  | 'food_rw_banner'
  | 'food_rw_1'
  | 'food_rw_2'
  | 'food_rw_3'
  | 'food_rw_4'
  | 'clue_tangan'
  | 'clue_air'
  | 'clue_kebun';

export interface ThemeAccentTokens {
  cardBgClass: string;
  cardBorderClass: string;
  badgeBgClass: string;
}

export interface MaterialItem {
  id: string;
  label: string;
  /** Kalimat pendek ramah anak (1 kalimat singkat, bukan paragraf) */
  shortSentence: string;
  illustrationId: IllustrationId;
  audioKey: string;
  sfxId?: SfxId;
  cardBgClass: string;
  cardBorderClass: string;
  badgeBgClass: string;
}

export interface QuizRound {
  id: string;
  promptHint: string;
  audioKey: string;
  correctOptionId: string;
  optionIds: string[];
  /** Opsional untuk tahap penguatan yang memakai petunjuk visual konteks/habitat */
  clueLabel?: string;
  clueIllustrationId?: IllustrationId;
}

export interface QuizSectionConfig {
  title: string;
  introAudioKey?: string;
  rounds: QuizRound[];
}

export interface RealWorldStep {
  id: string;
  stepNumber: number;
  label: string;
  instructionSummary: string;
  illustrationId?: IllustrationId;
  cardBgClass?: string;
  cardBorderClass?: string;
  audioKey: string;
}

export interface RealWorldSectionConfig {
  title: string;
  introAudioKey: string;
  bannerIllustrationId?: IllustrationId;
  safetyNote: string;
  offlineGuidance: string;
  steps: RealWorldStep[];
}

export interface ThemeDefinition {
  id: string;
  title: string;
  status: ThemeAvailabilityStatus;
  /** Menandai apakah tema & materinya sudah mendapat validasi final guru/klien */
  approvalStatus: ThemeApprovalStatus;
  shortDescription: string;
  previewIllustrationId: IllustrationId;
  activityHighlights: string[];
  accent: ThemeAccentTokens;
  introAudioKey: string;
  materials: MaterialItem[];
  digitalQuiz: QuizSectionConfig;
  realWorldActivity: RealWorldSectionConfig;
  followUpActivity: QuizSectionConfig;
  audioCues: AudioCueMap;
}
