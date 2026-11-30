import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function CelebrationPage() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { resetThemeSession, startTheme } = useSessionFlow(themeId);

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const handleReplayTheme = () => {
    startTheme(theme.id);
    navigate(`/tema/${theme.id}/materi`);
  };

  const handleGoThemes = () => {
    resetThemeSession(null);
    navigate('/tema');
  };

  const handleGoHome = () => {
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
      <section className="w-full max-w-2xl bg-white/95 border-4 border-amber-300 rounded-[2.5rem] p-6 sm:p-10 shadow-card-soft flex flex-col items-center text-center gap-5 anim-pop">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl sm:text-5xl font-bold text-amber-950">
            Hebat sekali!
          </h1>
          <AudioControlButton cueKey="selesai" label="Dengarkan ucapan penutup" />
        </div>

        <BoboMascot mood="excited" sizeClass="w-36 h-36 sm:w-44 sm:h-44" />

        <p className="text-sm sm:text-base text-amber-900/90 max-w-md">
          Kamu sudah menyelesaikan rangkaian belajar tema {theme.title}. Selebrasi
          ini bersifat sementara untuk sesi ini saja.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
