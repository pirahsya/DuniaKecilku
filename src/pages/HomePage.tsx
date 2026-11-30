import { useNavigate } from 'react-router-dom';
import { ButterflyIllustration } from '../assets/illustrations/insectIllustrations';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { useAudio } from '../hooks/useAudio';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function HomePage() {
  const navigate = useNavigate();
  const { playSfx, playNarration } = useAudio();

  const handleStart = () => {
    playSfx('next');
    navigate('/tema');
  };

  const handleGreetBobo = () => {
    playSfx('pop');
    playNarration('beranda');
  };

  return (
    <AppShellLayout stage="home" audioCueKey="beranda">
      <section className="w-full max-w-2xl flex flex-col items-center text-center gap-5 sm:gap-6 anim-pop py-3">
        <div className="flex flex-wrap items-center justify-center gap-3 bg-white/95 px-4 sm:px-6 py-3 rounded-full border-4 border-amber-300 shadow-card-soft">
          <AudioControlButton cueKey="beranda" label="Dengarkan sapaan Bobo" />
          <h1 className="text-3xl sm:text-5xl font-bold text-amber-950">
            Halo, teman!
          </h1>
        </div>

        <div className="relative flex items-center justify-center my-1">
          <button
            type="button"
            onClick={handleGreetBobo}
            aria-label="Sapa Bobo"
            className="rounded-full p-2 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-4 focus-visible:outline-sky-600 focus-visible:outline-offset-4 cursor-pointer"
          >
            <BoboMascot mood="happy" sizeClass="w-44 h-44 sm:w-56 sm:h-56" />
          </button>

          <div
            className="hidden sm:block absolute -right-24 top-2 anim-float pointer-events-none"
            aria-hidden="true"
          >
            <ButterflyIllustration className="w-28 h-24" />
          </div>
        </div>

        <ChunkyButton
          tone="emerald"
          onClick={handleStart}
          className="min-w-[230px] px-10 py-4 sm:py-5 text-2xl sm:text-3xl gap-3"
        >
          <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none" aria-hidden="true">
            <path
              d="M20 14 L50 32 L20 50 Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <span>Mulai!</span>
        </ChunkyButton>
      </section>
    </AppShellLayout>
  );
}
