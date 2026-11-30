import type { ThemeDefinition } from '../../types/theme';

/**
 * Kerangka data kandidat tema pertama ("Dunia Serangga") yang mengacu pada mockup HTML.
 * Catatan: Status approval masih 'pending_review' karena materi, daftar tema awal,
 * serta keselamatan aktivitas nyata belum mendapat validasi final guru PAUD (SRS Appendix C).
 */
export const insectsDraftTheme: ThemeDefinition = {
  id: 'serangga',
  title: 'Dunia Serangga',
  status: 'active',
  approvalStatus: 'pending_review',
  shortDescription:
    'Mengenal serangga di sekitar kita lewat cerita bergambar, pengamatan aman, dan tebak-tebakan seru.',
  activityHighlights: [
    'Kenali serangga lewat kartu cerita',
    'Main tebak gambar bersama Bobo',
    'Amati alam sekitar dengan aman',
    'Cocokkan serangga dan tempatnya',
  ],
  accent: {
    cardBgClass: 'bg-lime-50',
    cardBorderClass: 'border-lime-400',
    badgeBgClass: 'bg-emerald-500',
  },
  introAudioKey: 'pilih_tema',
  materials: [
    {
      id: 'item-1',
      label: 'Materi 1 (Slot)',
      placeholderCaption: 'Slot kartu materi digital 1 — menunggu validasi konten & ilustrasi final.',
      audioKey: 'serangga_kupu',
      sfxId: 'pop',
    },
    {
      id: 'item-2',
      label: 'Materi 2 (Slot)',
      placeholderCaption: 'Slot kartu materi digital 2 — menunggu validasi konten & ilustrasi final.',
      audioKey: 'serangga_lebah',
      sfxId: 'pop',
    },
  ],
  digitalQuiz: {
    title: 'Permainan Digital',
    rounds: [
      {
        id: 'dq-1',
        promptHint: 'Slot pertanyaan permainan digital (belum diimplementasikan penuh).',
        audioKey: 'game1_q1',
        correctOptionId: 'item-1',
        optionIds: ['item-1', 'item-2'],
      },
    ],
  },
  realWorldActivity: {
    title: 'Aktivitas Nyata',
    introAudioKey: 'nyata_intro',
    safetyNote:
      'Dampingi anak saat mengamati lingkungan sekitar. Amati dari jarak aman dan jangan menyentuh serangga secara langsung.',
    steps: [
      {
        id: 'step-1',
        stepNumber: 1,
        label: 'Langkah 1',
        instructionSummary: 'Slot instruksi observasi aman tahap 1.',
        audioKey: 'nyata_step1',
      },
      {
        id: 'step-2',
        stepNumber: 2,
        label: 'Langkah 2',
        instructionSummary: 'Slot instruksi observasi aman tahap 2.',
        audioKey: 'nyata_step2',
      },
    ],
  },
  followUpActivity: {
    title: 'Aktivitas Lanjutan',
    introAudioKey: 'game2_intro',
    rounds: [
      {
        id: 'fu-1',
        promptHint: 'Slot latihan penguatan setelah aktivitas nyata.',
        clueLabel: 'Slot petunjuk visual hasil pengamatan',
        audioKey: 'game2_q1',
        correctOptionId: 'item-1',
        optionIds: ['item-1', 'item-2'],
      },
    ],
  },
  audioCues: {
    serangga_kupu: {
      key: 'serangga_kupu',
      file: 'serangga/serangga-kupu.mp3',
      ready: false,
      transcript: 'Slot naskah materi 1 (menunggu finalisasi guru & produksi MP3).',
      tone: 'Kagum, lembut',
    },
    serangga_lebah: {
      key: 'serangga_lebah',
      file: 'serangga/serangga-lebah.mp3',
      ready: false,
      transcript: 'Slot naskah materi 2 (menunggu finalisasi guru & produksi MP3).',
      tone: 'Penasaran, bersahabat',
    },
    game1_q1: {
      key: 'game1_q1',
      file: 'serangga/game1-q1.mp3',
      ready: false,
      transcript: 'Slot naskah soal permainan digital (menunggu finalisasi).',
      tone: 'Bertanya hangat',
    },
    nyata_intro: {
      key: 'nyata_intro',
      file: 'serangga/nyata-intro.mp3',
      ready: false,
      transcript: 'Slot naskah pengantar aktivitas nyata jarak aman.',
      tone: 'Tenang, mengingatkan keselamatan',
    },
    nyata_step1: {
      key: 'nyata_step1',
      file: 'serangga/nyata-step1.mp3',
      ready: false,
      transcript: 'Slot naskah langkah 1 aktivitas nyata.',
      tone: 'Ceria, jelas',
    },
    nyata_step2: {
      key: 'nyata_step2',
      file: 'serangga/nyata-step2.mp3',
      ready: false,
      transcript: 'Slot naskah langkah 2 aktivitas nyata.',
      tone: 'Lembut, mengingatkan keselamatan',
    },
    game2_intro: {
      key: 'game2_intro',
      file: 'serangga/game2-intro.mp3',
      ready: false,
      transcript: 'Slot naskah pembuka aktivitas lanjutan.',
      tone: 'Hangat menyambut kembali',
    },
    game2_q1: {
      key: 'game2_q1',
      file: 'serangga/game2-q1.mp3',
      ready: false,
      transcript: 'Slot naskah soal aktivitas lanjutan.',
      tone: 'Kagum, bertanya sederhana',
    },
  },
};
