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
      className="flex items-center gap-1.5 sm:gap-2 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-1.5 rounded-full border-4 border-amber-300 shadow-sm"
    >
      {JOURNEY_STEPS.map((step, index) => {
        const done = index < activeIdx;
        const active = index === activeIdx;
        return (
          <div key={step.stage} className="flex items-center gap-1">
            <span
              aria-current={active ? 'step' : undefined}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm border-2 transition-transform ${
                done
                  ? 'bg-emerald-400 border-emerald-600 text-white'
                  : active
                    ? 'bg-amber-400 border-amber-600 text-amber-950 scale-105'
                    : 'bg-amber-100 border-amber-200 text-amber-700'
              }`}
            >
              {index + 1}
            </span>
            <span
              className={`text-xs sm:text-sm font-bold hidden md:inline ${
                active ? 'text-amber-950' : 'text-amber-800/75'
              }`}
            >
              {step.label}
            </span>
            {index < JOURNEY_STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className={`w-2.5 sm:w-4 h-1 rounded-full ${
                  done ? 'bg-emerald-400' : 'bg-amber-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
