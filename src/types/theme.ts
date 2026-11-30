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
  | 'theme_rumah';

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
  audioKey: string;
}

export interface RealWorldSectionConfig {
  title: string;
  introAudioKey: string;
  safetyNote: string;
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
