import type { ThemeDefinition } from '../../types/theme';
import { AudioControlButton } from '../common/AudioControlButton';
import { ChunkyButton } from '../common/ChunkyButton';
import { BoboMascot } from '../mascot/BoboMascot';

interface ThemeIntroPanelProps {
  theme: ThemeDefinition;
  onStart: () => void;
  onClose: () => void;
}

/**
 * Panel pengantar tema untuk memenuhi REQ-3 (informasi singkat dan visual pendukung)
 * sebelum anak masuk ke rangkaian materi dan aktivitas tema.
 */
export function ThemeIntroPanel({
  theme,
  onStart,
  onClose,
}: ThemeIntroPanelProps) {
  return (
    <section
      aria-labelledby="theme-intro-title"
      className="w-full max-w-2xl bg-white/95 border-4 border-emerald-400 rounded-[2rem] p-5 sm:p-7 shadow-card-soft anim-pop flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <BoboMascot mood="happy" sizeClass="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
          <div>
            <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Pengantar Tema
            </span>
            <h2
              id="theme-intro-title"
              className="mt-1 text-2xl sm:text-3xl font-bold text-amber-950"
            >
              {theme.title}
            </h2>
          </div>
        </div>

        <AudioControlButton
          cueKey={theme.introAudioKey}
          themeId={theme.id}
          label={`Dengarkan pengantar ${theme.title}`}
        />
      </div>

      <p className="text-base sm:text-lg text-amber-900 leading-relaxed">
        {theme.shortDescription}
      </p>

      <div className="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-4">
        <p className="text-sm font-bold text-amber-950 mb-2">
          Rangkaian kegiatan:
        </p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-amber-900">
          {theme.activityHighlights.map((highlight, idx) => (
            <li key={highlight} className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-amber-950 font-bold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        <ChunkyButton tone="neutral" onClick={onClose} className="px-6 py-3 text-base">
          Tutup
        </ChunkyButton>
        <ChunkyButton tone="emerald" onClick={onStart} className="px-8 py-3 text-lg">
          Mulai Belajar
        </ChunkyButton>
      </div>
    </section>
  );
}
