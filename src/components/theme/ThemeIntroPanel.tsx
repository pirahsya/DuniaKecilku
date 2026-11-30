import { useEffect, useRef } from 'react';
import type { ThemeDefinition } from '../../types/theme';
import { AudioControlButton } from '../common/AudioControlButton';
import { ChunkyButton } from '../common/ChunkyButton';
import { IllustrationRenderer } from '../common/IllustrationRenderer';
import { BoboMascot } from '../mascot/BoboMascot';

interface ThemeIntroPanelProps {
  theme: ThemeDefinition;
  onStart: () => void;
  onClose: () => void;
}

/**
 * Modal pengantar tema untuk memenuhi REQ-3 (informasi singkat dan visual pendukung)
 * sebelum anak masuk ke rangkaian materi dan aktivitas tema.
 */
export function ThemeIntroPanel({
  theme,
  onStart,
  onClose,
}: ThemeIntroPanelProps) {
  const startButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    startButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 bg-amber-950/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="theme-intro-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border-4 border-emerald-500 rounded-[2rem] p-4 sm:p-7 shadow-card-soft anim-pop flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <BoboMascot mood="happy" sizeClass="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-block text-xs font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                  Pengantar Tema
                </span>
                {theme.approvalStatus === 'pending_review' && (
                  <span className="inline-block text-xs font-semibold text-amber-950 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-300">
                    Draft Kandidat
                  </span>
                )}
              </div>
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
            showStatusLabel
          />
        </div>

        <div
          className={`flex flex-col sm:flex-row items-center gap-4 border-2 rounded-2xl p-4 ${theme.accent.cardBgClass} ${theme.accent.cardBorderClass}`}
        >
          <IllustrationRenderer
            id={theme.previewIllustrationId}
            className="w-32 h-24 sm:w-36 sm:h-28 shrink-0"
          />
          <p className="text-base sm:text-lg text-amber-950 leading-snug text-center sm:text-left">
            {theme.shortDescription}
          </p>
        </div>

        <div className="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-4">
          <p className="text-sm font-bold text-amber-950 mb-2">
            Yang akan kita lakukan:
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-amber-950">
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
          <ChunkyButton
            tone="neutral"
            onClick={onClose}
            className="px-6 py-3 text-base"
          >
            Kembali
          </ChunkyButton>
          <button
            ref={startButtonRef}
            type="button"
            onClick={onStart}
            className="btn-chunky inline-flex items-center justify-center rounded-full border-4 font-bold bg-emerald-600 text-white border-white shadow-emerald-3d px-8 py-3.5 text-lg"
          >
            Mulai Belajar!
          </button>
        </div>
      </section>
    </div>
  );
}
