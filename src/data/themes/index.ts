import type { AudioCueMap } from '../../types/audio';
import type { ThemeDefinition } from '../../types/theme';
import { insectsDraftTheme } from './insectsDraft';

/**
 * Registry tema terpusat.
 * Untuk menambah tema baru di tahap berikutnya, cukup tambahkan file definisi tema
 * di folder ini lalu daftarkan ke array THEMES tanpa mengubah komponen halaman.
 */
export const THEMES: ThemeDefinition[] = [insectsDraftTheme];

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
  selesai: {
    key: 'selesai',
    file: 'common/selesai.mp3',
    ready: false,
    transcript: 'Hebat sekali! Hari ini seru, ya! Bobo senang bermain denganmu.',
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
