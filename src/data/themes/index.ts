import type { AudioCueMap } from '../../types/audio';
import type { IllustrationId, ThemeDefinition } from '../../types/theme';
import { insectsDraftTheme } from './insectsDraft';

function createComingSoonTheme(
  id: string,
  title: string,
  shortDescription: string,
  previewIllustrationId: IllustrationId,
  cardBgClass: string,
  cardBorderClass: string,
): ThemeDefinition {
  return {
    id,
    title,
    status: 'coming_soon',
    approvalStatus: 'pending_review',
    shortDescription,
    previewIllustrationId,
    activityHighlights: [],
    accent: {
      cardBgClass,
      cardBorderClass,
      badgeBgClass: 'bg-slate-400',
    },
    introAudioKey: 'tema_segera',
    materials: [],
    digitalQuiz: { title: '', rounds: [] },
    realWorldActivity: {
      title: '',
      introAudioKey: 'tema_segera',
      safetyNote: '',
      offlineGuidance:
        'Letakkan layar sejenak saat melakukan aktivitas nyata di lingkungan sekitar bersama pendamping.',
      steps: [],
    },
    followUpActivity: { title: '', rounds: [] },
    audioCues: {},
  };
}

/**
 * Registry tema terpusat.
 * Tema aktif pertama ("Dunia Serangga") berstatus kandidat/draft demonstrasi.
 * Tema bertanda coming_soon merepresentasikan daftar pratinjau pada mockup.
 */
export const THEMES: ThemeDefinition[] = [
  insectsDraftTheme,
  createComingSoonTheme(
    'tubuhku',
    'Tubuhku',
    'Mengenal bagian tubuh dan cara merawat diri.',
    'theme_tubuhku',
    'bg-amber-50',
    'border-amber-300',
  ),
  createComingSoonTheme(
    'hewan',
    'Hewan Sekitarku',
    'Mengenal hewan yang hidup di lingkungan sekitar.',
    'theme_hewan',
    'bg-sky-50',
    'border-sky-300',
  ),
  createComingSoonTheme(
    'makanan',
    'Makanan Sehat',
    'Mengenal buah, sayur, dan makanan bergizi.',
    'theme_makanan',
    'bg-pink-50',
    'border-pink-300',
  ),
  createComingSoonTheme(
    'rumah',
    'Rumahku',
    'Mengenal ruangan dan benda di dalam rumah.',
    'theme_rumah',
    'bg-indigo-50',
    'border-indigo-300',
  ),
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
