import type { MaterialItem } from '../../types/theme';
import { IllustrationRenderer } from '../common/IllustrationRenderer';

export type OptionVisualState = 'idle' | 'correct' | 'wobble' | 'tried';

interface QuizOptionCardProps {
  item: MaterialItem;
  visualState: OptionVisualState;
  disabled: boolean;
  onSelect: (itemId: string) => void;
}

export function QuizOptionCard({
  item,
  visualState,
  disabled,
  onSelect,
}: QuizOptionCardProps) {
  const isCorrect = visualState === 'correct';
  const isWobble = visualState === 'wobble';
  const isTried = visualState === 'tried';

  const stateClasses = isCorrect
    ? 'ring-8 ring-emerald-500 bg-emerald-50 border-emerald-600 anim-jump'
    : isWobble
      ? 'bg-amber-50 border-amber-500 border-dashed anim-wobble'
      : isTried
        ? 'bg-white/85 border-slate-400 border-dashed opacity-75'
        : `bg-white ${item.cardBorderClass}`;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(item.id)}
      aria-label={
        isCorrect
          ? `${item.label}, jawaban benar`
          : isTried || isWobble
            ? `${item.label}, belum tepat, coba yang lain`
            : `Pilih ${item.label}`
      }
      className={`btn-chunky relative rounded-[1.8rem] sm:rounded-[2rem] border-[5px] p-3.5 sm:p-5 shadow-card-soft flex flex-row sm:flex-col items-center justify-start sm:justify-center gap-3 sm:gap-2 min-h-[108px] sm:min-h-[225px] text-left sm:text-center ${stateClasses}`}
    >
      {/* Penanda non-warna untuk jawaban benar */}
      {isCorrect && (
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-full border-2 border-white shadow-xs">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
            <path
              d="M5 13 L10 18 L19 7"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Benar!</span>
        </span>
      )}

      {/* Penanda non-warna untuk pilihan yang belum tepat */}
      {(isTried || isWobble) && (
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-amber-100 text-amber-950 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-400">
          <span aria-hidden="true">↻</span>
          <span>Coba lagi</span>
        </span>
      )}

      <IllustrationRenderer
        id={item.illustrationId}
        className="w-24 h-20 sm:w-40 sm:h-36 shrink-0"
      />

      <span className="text-xl sm:text-2xl font-bold text-amber-950">
        {item.label}
      </span>
    </button>
  );
}
