import type { AudioCueMap } from '../../types/audio';
import type { ThemeDefinition } from '../../types/theme';
import { cultureDraftTheme } from './cultureDraft';
import { healthyFoodDraftTheme } from './healthyFoodDraft';
import { insectsDraftTheme } from './insectsDraft';
import { selfBodyDraftTheme } from './selfBodyDraft';
import { socialEnvDraftTheme } from './socialEnvDraft';

/**
 * Registry tema terpusat.
 * Seluruh tema (T1–T4 beserta tema contoh Dunia Serangga) aktif digunakan
 * melalui komponen data-driven yang sama, dengan status approval 'pending_review'.
 */
export const THEMES: ThemeDefinition[] = [
  selfBodyDraftTheme,
  socialEnvDraftTheme,
  cultureDraftTheme,
  healthyFoodDraftTheme,
  insectsDraftTheme,
];

export const COMMON_AUDIO_CUES: AudioCueMap = {
  beranda: {
    key: 'beranda',
    file: 'common/beranda.mp3',
    ready: false,
    transcript: 'Halo, teman-teman! Aku Bobo. Yuk, main bersama di Dunia Kecilku!',
    tone: 'Hangat, ramah, ceria menyambut',
  },
  pilih_tema: {
    key: 'pilih_tema',
    file: 'common/pilih-tema.mp3',
    ready: false,
    transcript: 'Wah, ada banyak tempat seru! Yuk, pilih tema belajarnya!',
    tone: 'Antusias, mengajak dengan lembut',
  },
  tema_segera: {
    key: 'tema_segera',
    file: 'common/tema-segera.mp3',
    ready: false,
    transcript: 'Yang ini nanti dulu, ya. Yuk, kita main tema yang sudah siap!',
    tone: 'Lembut, mengarahkan dengan hangat',
  },
  benar_1: {
    key: 'benar_1',
    file: 'common/benar-1.mp3',
    ready: false,
    transcript: 'Yeay, betul sekali! Hebat!',
    tone: 'Senang tulus',
  },
  benar_2: {
    key: 'benar_2',
    file: 'common/benar-2.mp3',
    ready: false,
    transcript: 'Wah, keren! Jawabanmu tepat!',
    tone: 'Bangga, ceria',
  },
  benar_3: {
    key: 'benar_3',
    file: 'common/benar-3.mp3',
    ready: false,
    transcript: 'Hore, benar! Kamu hebat sekali!',
    tone: 'Hangat, memberi semangat',
  },
  coba_lagi_1: {
    key: 'coba_lagi_1',
    file: 'common/coba-lagi-1.mp3',
    ready: false,
    transcript: 'Hampir benar! Yuk, coba lagi, ya!',
    tone: 'Sangat lembut, menyemangati',
  },
  coba_lagi_2: {
    key: 'coba_lagi_2',
    file: 'common/coba-lagi-2.mp3',
    ready: false,
    transcript: 'Pelan-pelan, yuk kita lihat lagi! Kamu pasti bisa.',
    tone: 'Sabar, hangat',
  },
  selesai: {
    key: 'selesai',
    file: 'common/selesai.mp3',
    ready: false,
    transcript: 'Yeay, hebat sekali! Hari ini seru, ya! Bobo senang bermain denganmu.',
    tone: 'Hangat, gembira',
  },
};

export function getThemeById(themeId: string | undefined): ThemeDefinition | undefined {
  if (!themeId) return undefined;
  return THEMES.find((theme) => theme.id === themeId);
}

export function getAudioCueByKey(
  cueKey: string,
  themeId?: string | null,
): AudioCueMap[string] | undefined {
  if (themeId) {
    const theme = getThemeById(themeId);
    if (theme && cueKey in theme.audioCues) {
      return theme.audioCues[cueKey];
    }
  }
  return COMMON_AUDIO_CUES[cueKey];
}
