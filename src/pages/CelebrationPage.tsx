import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ConfettiBurst } from '../components/activity/ConfettiBurst';
import { StarProgressBar } from '../components/activity/StarProgressBar';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { IllustrationRenderer } from '../components/common/IllustrationRenderer';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useAudio } from '../hooks/useAudio';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function CelebrationPage() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { resetThemeSession, startTheme } = useSessionFlow(themeId);
  const { playSfx, stopNarration } = useAudio();

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const handleReplayTheme = () => {
    stopNarration();
    playSfx('next');
    startTheme(theme.id);
    navigate(`/tema/${theme.id}/materi`);
  };

  const handleGoThemes = () => {
    stopNarration();
    playSfx('back');
    resetThemeSession(null);
    navigate('/tema');
  };

  const handleGoHome = () => {
    stopNarration();
    playSfx('back');
    resetThemeSession(null);
    navigate('/');
  };

  return (
    <AppShellLayout
      stage="celebration"
      themeId={theme.id}
      backTo={`/tema/${theme.id}/lanjutan`}
      audioCueKey="selesai"
    >
      <ConfettiBurst active />

      <section className="w-full max-w-2xl bg-white/95 border-[5px] border-amber-300 rounded-[2.5rem] p-6 sm:p-10 shadow-card-soft flex flex-col items-center text-center gap-5 anim-pop">
        <StarProgressBar total={3} completedCount={3} />

        <div className="flex flex-wrap items-center justify-center gap-3">
          <h1 className="text-3xl sm:text-5xl font-bold text-amber-950">
            Hebat sekali!
          </h1>
          <AudioControlButton cueKey="selesai" label="Dengarkan ucapan penutup" />
        </div>

        <div className="flex items-center justify-center gap-3 sm:gap-6">
          <BoboMascot mood="excited" sizeClass="w-36 h-36 sm:w-44 sm:h-44" />
          <IllustrationRenderer
            id="medal_gold"
            className="w-24 h-24 sm:w-32 sm:h-32"
          />
        </div>

        <p className="text-sm sm:text-base text-amber-900/90 max-w-md">
          Kamu sudah menyelesaikan seluruh kegiatan tema {theme.title}.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <ChunkyButton
            tone="emerald"
            onClick={handleReplayTheme}
            className="px-7 py-3.5 text-lg"
          >
            Main lagi
          </ChunkyButton>
          <ChunkyButton
            tone="amber"
            onClick={handleGoThemes}
            className="px-7 py-3.5 text-lg"
          >
            Pilih Tema
          </ChunkyButton>
          <ChunkyButton
            tone="sky"
            onClick={handleGoHome}
            className="px-7 py-3.5 text-lg"
          >
            Beranda
          </ChunkyButton>
        </div>
      </section>
    </AppShellLayout>
  );
}
