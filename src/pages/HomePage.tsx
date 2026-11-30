import { useNavigate } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <AppShellLayout stage="home" audioCueKey="beranda">
      <section className="w-full max-w-2xl flex flex-col items-center text-center gap-6 anim-pop py-4">
        <div className="flex items-center gap-3 bg-white/95 px-6 py-3 rounded-full border-4 border-amber-300 shadow-card-soft">
          <AudioControlButton cueKey="beranda" label="Dengarkan sapaan Bobo" />
          <h1 className="text-3xl sm:text-5xl font-bold text-amber-950">
            Halo, teman!
          </h1>
        </div>

        <BoboMascot mood="happy" sizeClass="w-40 h-40 sm:w-48 sm:h-48" />

        <p className="text-base sm:text-lg text-amber-950/90 max-w-md bg-white/80 px-5 py-2.5 rounded-2xl border-2 border-amber-200">
          Media belajar PAUD berbasis aktivitas tematik bersama Bobo.
        </p>

        <ChunkyButton
          tone="emerald"
          onClick={() => navigate('/tema')}
          className="min-w-[220px] px-10 py-4 text-2xl sm:text-3xl gap-3"
        >
          <span>Mulai!</span>
        </ChunkyButton>
      </section>
    </AppShellLayout>
  );
}
