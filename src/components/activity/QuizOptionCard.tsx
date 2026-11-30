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
  const stateClasses =
    visualState === 'correct'
      ? 'ring-8 ring-emerald-400 bg-emerald-50 border-emerald-500 anim-jump'
      : visualState === 'wobble'
        ? 'bg-amber-50 border-amber-400 anim-wobble'
        : visualState === 'tried'
          ? 'bg-white/80 opacity-65'
          : `bg-white ${item.cardBorderClass}`;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(item.id)}
      aria-label={`Pilih ${item.label}`}
      className={`btn-chunky relative rounded-[2rem] border-[5px] p-4 sm:p-5 shadow-card-soft flex flex-col items-center justify-center gap-2 min-h-[195px] sm:min-h-[235px] ${stateClasses}`}
    >
      <IllustrationRenderer
        id={item.illustrationId}
        className="w-36 h-32 sm:w-44 sm:h-36"
      />
      <span className="text-xl sm:text-2xl font-bold text-amber-950">
        {item.label}
      </span>
      {visualState === 'tried' && (
        <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full">
          Coba yang lain
        </span>
      )}
    </button>
  );
}
