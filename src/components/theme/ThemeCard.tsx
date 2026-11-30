import type { ThemeDefinition } from '../../types/theme';
import { ChunkyButton } from '../common/ChunkyButton';
import { IllustrationRenderer } from '../common/IllustrationRenderer';

interface ThemeCardProps {
  theme: ThemeDefinition;
  isSelected: boolean;
  onSelect: (theme: ThemeDefinition) => void;
}

export function ThemeCard({ theme, isSelected, onSelect }: ThemeCardProps) {
  const isAvailable = theme.status === 'active';

  return (
    <article
      className={`relative h-full rounded-[2rem] border-4 p-5 shadow-card-soft flex flex-col items-center text-center gap-3 transition-transform ${
        theme.accent.cardBgClass
      } ${theme.accent.cardBorderClass} ${
        isSelected && isAvailable ? 'ring-4 ring-yellow-300' : ''
      } ${!isAvailable ? 'opacity-85' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full text-white shadow-xs ${
            isAvailable ? theme.accent.badgeBgClass : 'bg-slate-400'
          }`}
        >
          {isAvailable ? 'Ayo main!' : 'Segera'}
        </span>
        {isAvailable && theme.approvalStatus === 'pending_review' && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
            Draft
          </span>
        )}
      </div>

      <div className="py-1 flex items-center justify-center">
        <IllustrationRenderer id={theme.previewIllustrationId} />
      </div>

      <h2 className="text-2xl font-bold text-amber-950 leading-tight">
        {theme.title}
      </h2>

      <p className="text-sm sm:text-base text-amber-900/90 leading-snug flex-1">
        {theme.shortDescription}
      </p>

      <ChunkyButton
        tone={isAvailable ? 'emerald' : 'neutral'}
        onClick={() => onSelect(theme)}
        aria-disabled={!isAvailable}
        className={`mt-1 w-full max-w-[210px] py-3 text-lg ${
          !isAvailable ? 'opacity-80' : ''
        }`}
      >
        {isAvailable ? 'Pilih Tema' : 'Segera Hadir'}
      </ChunkyButton>
    </article>
  );
}
