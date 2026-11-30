import type { LearningStage } from '../../types/session';

interface StepProgressBarProps {
  currentStage: LearningStage;
}

const JOURNEY_STEPS: Array<{
  stage: Extract<LearningStage, 'material' | 'digital_quiz' | 'real_world' | 'follow_up'>;
  label: string;
}> = [
  { stage: 'material', label: 'Kenal' },
  { stage: 'digital_quiz', label: 'Main' },
  { stage: 'real_world', label: 'Taman' },
  { stage: 'follow_up', label: 'Hebat' },
];

export function StepProgressBar({ currentStage }: StepProgressBarProps) {
  const activeIdx =
    currentStage === 'celebration'
      ? JOURNEY_STEPS.length
      : JOURNEY_STEPS.findIndex((step) => step.stage === currentStage);

  if (activeIdx < 0) return null;

  return (
    <nav
      aria-label="Tahap belajar tema"
      className="flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur-sm px-3 sm:px-4 py-1.5 rounded-full border-4 border-amber-300 shadow-sm max-w-full overflow-x-auto"
    >
      {JOURNEY_STEPS.map((step, index) => {
        const done = index < activeIdx;
        const active = index === activeIdx;
        const statusLabel = done
          ? 'selesai'
          : active
            ? 'sedang aktif'
            : 'belum dikerjakan';

        return (
          <div key={step.stage} className="flex items-center gap-1 shrink-0">
            <span
              aria-current={active ? 'step' : undefined}
              aria-label={`Tahap ${index + 1}: ${step.label} (${statusLabel})`}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm border-2 transition-transform ${
                done
                  ? 'bg-emerald-600 border-emerald-800 text-white'
                  : active
                    ? 'bg-amber-400 border-amber-700 text-amber-950 scale-105'
                    : 'bg-amber-100 border-amber-300 text-amber-900'
              }`}
            >
              {index + 1}
            </span>
            <span
              className={`text-xs sm:text-sm font-bold hidden sm:inline ${
                active ? 'text-amber-950' : 'text-amber-900/85'
              }`}
            >
              {step.label}
            </span>
            {index < JOURNEY_STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className={`w-2 sm:w-4 h-1 rounded-full ${
                  done ? 'bg-emerald-500' : 'bg-amber-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
