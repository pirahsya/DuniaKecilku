import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { RealWorldStepCard } from '../components/activity/RealWorldStepCard';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { IllustrationRenderer } from '../components/common/IllustrationRenderer';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useAudio } from '../hooks/useAudio';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';
import type { RealWorldStep } from '../types/theme';

export function RealWorldActivityPage() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { themeSession, toggleExploredStep } = useSessionFlow(themeId);
  const { playSfx, playNarration, stopNarration } = useAudio();

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const activity = theme.realWorldActivity;

  const handleTapBanner = () => {
    playSfx('pop');
    playNarration(activity.introAudioKey, theme.id);
  };

  const handleToggleStep = (step: RealWorldStep) => {
    playSfx('pop');
    playNarration(step.audioKey, theme.id);
    toggleExploredStep(theme.id, step.id);
  };

  const handleContinue = () => {
    stopNarration();
    playSfx('next');
    navigate(`/tema/${theme.id}/lanjutan`);
  };

  return (
    <AppShellLayout
      stage="real_world"
      themeId={theme.id}
      backTo={`/tema/${theme.id}/main`}
      audioCueKey={activity.introAudioKey}
    >
      <section className="w-full max-w-4xl flex flex-col items-center gap-4 sm:gap-5 anim-pop pb-8">
        {/* Judul singkat & audio pengantar */}
        <div className="flex flex-wrap items-center justify-center gap-3 bg-white/95 px-5 sm:px-6 py-3 rounded-full border-4 border-emerald-400 shadow-card-soft">
          <AudioControlButton
            cueKey={activity.introAudioKey}
            themeId={theme.id}
            label="Dengarkan instruksi aktivitas nyata"
            showStatusLabel
          />
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950">
            {activity.title}!
          </h1>
          {theme.approvalStatus === 'pending_review' && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
              Draft
            </span>
          )}
        </div>

        {/* Ilustrasi utama pengamatan jarak aman */}
        {activity.bannerIllustrationId && (
          <button
            type="button"
            onClick={handleTapBanner}
            aria-label="Lihat ilustrasi mengamati lingkungan dari jarak aman"
            className="w-full flex justify-center rounded-3xl focus-visible:outline-4 focus-visible:outline-sky-600 focus-visible:outline-offset-4 cursor-pointer"
          >
            <IllustrationRenderer id={activity.bannerIllustrationId} />
          </button>
        )}

        {/* Panduan Tanpa Layar & Keselamatan Pendamping */}
        <div className="w-full max-w-3xl bg-white/95 border-4 border-emerald-300 rounded-[2rem] p-4 sm:p-5 shadow-card-soft flex flex-col sm:flex-row items-center gap-4">
          <BoboMascot
            mood="explorer"
            sizeClass="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
          />
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="inline-block text-xs font-bold bg-sky-100 text-sky-900 border border-sky-300 px-3 py-1 rounded-full">
                Kegiatan Tanpa Layar
              </span>
              <span className="inline-block text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full">
                Keselamatan &amp; Pendamping
              </span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-emerald-950 leading-snug">
              {activity.offlineGuidance}
            </p>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-snug">
              {activity.safetyNote}
            </p>
          </div>
        </div>

        {/* 4 Kartu Langkah Interaktif */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {activity.steps.map((step) => (
            <RealWorldStepCard
              key={step.id}
              step={step}
              checked={themeSession.exploredStepIds.includes(step.id)}
              onToggle={() => handleToggleStep(step)}
            />
          ))}
        </div>

        {/* Lanjut ke Aktivitas Lanjutan setelah anak kembali */}
        <ChunkyButton
          tone="amber"
          onClick={handleContinue}
          className="mt-1 px-8 sm:px-10 py-4 text-xl sm:text-2xl gap-3"
        >
          <span>Sudah selesai!</span>
          <svg viewBox="0 0 64 64" className="w-7 h-7" fill="none" aria-hidden="true">
            <path
              d="M24 14 L44 32 L24 50"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </ChunkyButton>
      </section>
    </AppShellLayout>
  );
}
