import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function RealWorldActivityPage() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { themeSession, toggleExploredStep } = useSessionFlow(themeId);

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const activity = theme.realWorldActivity;

  return (
    <AppShellLayout
      stage="real_world"
      themeId={theme.id}
      backTo={`/tema/${theme.id}/main`}
      audioCueKey={activity.introAudioKey}
    >
      <section className="w-full max-w-4xl flex flex-col items-center gap-5 anim-pop pb-6">
        <div className="flex items-center gap-3 bg-white/95 px-6 py-3 rounded-full border-4 border-emerald-400 shadow-card-soft">
          <AudioControlButton
            cueKey={activity.introAudioKey}
            themeId={theme.id}
            label="Dengarkan instruksi aktivitas nyata"
          />
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950">
            {activity.title}
          </h1>
        </div>

        <div className="w-full max-w-2xl bg-white/95 border-4 border-emerald-300 rounded-[2rem] p-5 shadow-card-soft flex flex-col sm:flex-row items-center gap-4">
          <BoboMascot mood="explorer" sizeClass="w-24 h-24 shrink-0" />
          <div className="text-center sm:text-left">
            <span className="inline-block text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full">
              Arahan Keselamatan &amp; Pendampingan
            </span>
            <p className="mt-2 text-sm sm:text-base text-amber-950 leading-relaxed">
              {activity.safetyNote}
            </p>
          </div>
        </div>

        {/* Kartu langkah aktivitas nyata sementara dalam sesi */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
          {activity.steps.map((step) => {
            const checked = themeSession.exploredStepIds.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleExploredStep(theme.id, step.id)}
                aria-pressed={checked}
                className={`btn-chunky text-left rounded-3xl border-4 p-4 shadow-card-soft flex items-start gap-3 ${
                  checked
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                    : 'bg-white/95 border-sky-300'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-bold flex items-center justify-center shrink-0">
                  {step.stepNumber}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg font-bold text-amber-950">
                      {step.label}
                    </span>
                    <span className="text-xs font-bold text-emerald-700">
                      {checked ? 'Selesai' : 'Tandai'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-amber-900/80">
                    {step.instructionSummary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <ChunkyButton
          tone="amber"
          onClick={() => navigate(`/tema/${theme.id}/lanjutan`)}
          className="px-9 py-4 text-xl sm:text-2xl"
        >
          Sudah selesai!
        </ChunkyButton>
      </section>
    </AppShellLayout>
  );
}
