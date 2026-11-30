import type { RealWorldStep } from '../../types/theme';
import { IllustrationRenderer } from '../common/IllustrationRenderer';

interface RealWorldStepCardProps {
  step: RealWorldStep;
  checked: boolean;
  onToggle: () => void;
}

export function RealWorldStepCard({
  step,
  checked,
  onToggle,
}: RealWorldStepCardProps) {
  const bgClass = step.cardBgClass ?? 'bg-white/95';
  const borderClass = checked
    ? 'border-emerald-500 ring-4 ring-emerald-200'
    : (step.cardBorderClass ?? 'border-sky-300');

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={checked}
      className={`btn-chunky relative text-left rounded-3xl border-4 p-4 shadow-card-soft flex flex-col items-center gap-2 ${bgClass} ${borderClass}`}
    >
      <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-bold text-base flex items-center justify-center border-2 border-white shadow-xs">
        {step.stepNumber}
      </span>

      {checked && (
        <span
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-xs"
          aria-label="Langkah ditandai selesai"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" aria-hidden="true">
            <path
              d="M5 13 L10 18 L19 7"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}

      {step.illustrationId && (
        <div className="mt-3">
          <IllustrationRenderer id={step.illustrationId} className="w-24 h-20" />
        </div>
      )}

      <span className="text-lg sm:text-xl font-bold text-amber-950 text-center leading-tight">
        {step.label}
      </span>

      <p className="text-xs sm:text-sm text-amber-900/85 text-center leading-snug">
        {step.instructionSummary}
      </p>
    </button>
  );
}
