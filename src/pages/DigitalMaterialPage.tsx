import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { IllustrationRenderer } from '../components/common/IllustrationRenderer';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useAudio } from '../hooks/useAudio';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function DigitalMaterialPage() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { themeSession, setMaterialIndex } = useSessionFlow(themeId);
  const { playSfx, playNarration, stopNarration } = useAudio();

  const [isExcited, setIsExcited] = useState(false);
  const excitedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (excitedTimerRef.current !== null) {
        window.clearTimeout(excitedTimerRef.current);
      }
    };
  }, []);

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const totalItems = theme.materials.length;
  const currentIndex = Math.min(themeSession.materialIndex, Math.max(0, totalItems - 1));
  const currentItem = theme.materials[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex >= totalItems - 1;

  const triggerExcitedReaction = (itemAudioKey: string, itemSfx = currentItem?.sfxId) => {
    if (excitedTimerRef.current !== null) {
      window.clearTimeout(excitedTimerRef.current);
    }
    setIsExcited(false);
    window.requestAnimationFrame(() => {
      setIsExcited(true);
    });
    excitedTimerRef.current = window.setTimeout(() => {
      setIsExcited(false);
      excitedTimerRef.current = null;
    }, 650);

    playSfx(itemSfx ?? 'pop');
    playNarration(itemAudioKey, theme.id);
  };

  const handleGoIndex = (nextIndex: number, direction: 'prev' | 'next' | 'dot') => {
    const clamped = Math.max(0, Math.min(totalItems - 1, nextIndex));
    const targetItem = theme.materials[clamped];
    stopNarration();
    setIsExcited(false);
    setMaterialIndex(theme.id, clamped);

    if (direction === 'prev') playSfx('back');
    else if (direction === 'next') playSfx('next');
    else playSfx('pop');

    if (targetItem) {
      playNarration(targetItem.audioKey, theme.id);
    }
  };

  const handleStartQuiz = () => {
    stopNarration();
    playSfx('next');
    navigate(`/tema/${theme.id}/main`);
  };

  return (
    <AppShellLayout
      stage="material"
      themeId={theme.id}
      backTo="/tema"
      audioCueKey={currentItem ? currentItem.audioKey : theme.introAudioKey}
    >
      <section className="w-full max-w-3xl flex flex-col items-center gap-4 sm:gap-5 anim-pop pb-6">
        {/* Indikator titik halaman buku cerita */}
        <div
          className="flex items-center gap-2 sm:gap-2.5 bg-white/90 px-4 sm:px-5 py-2 rounded-full border-4 border-white shadow-sm"
          role="group"
          aria-label="Pilih halaman materi"
        >
          {theme.materials.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleGoIndex(idx, 'dot')}
              aria-label={`Buka ${item.label}`}
              aria-current={idx === currentIndex ? 'page' : undefined}
              className={`btn-chunky h-5 rounded-full border-2 transition-all ${
                idx === currentIndex
                  ? 'w-10 bg-amber-400 border-amber-600'
                  : 'w-5 bg-amber-100 border-amber-300 hover:bg-amber-200'
              }`}
            />
          ))}
        </div>

        {/* Kartu Buku Cerita Interaktif */}
        {currentItem && (
          <div
            className={`relative w-full rounded-[2.2rem] border-[5px] p-5 sm:p-8 shadow-card-soft flex flex-col items-center text-center gap-4 ${currentItem.cardBgClass} ${currentItem.cardBorderClass}`}
          >
            <div className="w-full flex items-center justify-between gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/90 text-amber-900 border border-amber-200">
                {theme.title} • {currentIndex + 1}/{totalItems}
              </span>
              {theme.approvalStatus === 'pending_review' && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                  Draft Materi
                </span>
              )}
            </div>

            {/* Ilustrasi besar yang dapat diketuk */}
            <button
              type="button"
              onClick={() => triggerExcitedReaction(currentItem.audioKey, currentItem.sfxId)}
              aria-label={`Ketuk gambar ${currentItem.label} untuk melihat gerakan dan suara`}
              className={`p-3 rounded-3xl transition-transform active:scale-95 focus-visible:outline-4 focus-visible:outline-sky-600 focus-visible:outline-offset-4 cursor-pointer ${
                isExcited ? 'insect-excited' : ''
              }`}
            >
              <IllustrationRenderer
                id={currentItem.illustrationId}
                className="w-48 h-40 sm:w-64 sm:h-52"
              />
            </button>

            {/* Label pendek & kontrol suara */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <AudioControlButton
                cueKey={currentItem.audioKey}
                themeId={theme.id}
                label={`Dengarkan ${currentItem.label}`}
                sizeClass="w-14 h-14 sm:w-16 sm:h-16"
                showStatusLabel
              />
              <div
                className={`bg-white px-6 sm:px-8 py-2.5 rounded-full border-4 shadow-sm ${currentItem.cardBorderClass}`}
              >
                <h1 className="text-2xl sm:text-4xl font-bold text-amber-950">
                  {currentItem.label}
                </h1>
              </div>
            </div>

            {/* Kalimat pendek ramah anak + Bobo menemani (tampil di mobile & desktop) */}
            <div className="flex items-center justify-center gap-3 bg-white/85 px-4 py-2.5 rounded-2xl border-2 border-white max-w-lg">
              <BoboMascot
                mood={isExcited ? 'excited' : 'happy'}
                sizeClass="w-14 h-14 sm:w-16 sm:h-16 shrink-0"
              />
              <p className="text-base sm:text-lg font-medium text-amber-950 text-left leading-snug">
                {currentItem.shortSentence}
              </p>
            </div>
          </div>
        )}

        {/* Navigasi Halaman Buku */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <ChunkyButton
            tone="amber"
            disabled={isFirst}
            onClick={() => handleGoIndex(currentIndex - 1, 'prev')}
            aria-label="Materi sebelumnya"
            className="px-5 sm:px-6 py-3.5 text-base sm:text-xl"
          >
            Sebelumnya
          </ChunkyButton>

          {isLast ? (
            <ChunkyButton
              tone="emerald"
              onClick={handleStartQuiz}
              className="flex-1 min-w-[160px] max-w-xs py-3.5 px-6 text-lg sm:text-2xl gap-2"
            >
              <span>Ayo main!</span>
            </ChunkyButton>
          ) : (
            <ChunkyButton
              tone="sky"
              onClick={() => handleGoIndex(currentIndex + 1, 'next')}
              aria-label="Materi berikutnya"
              className="flex-1 min-w-[160px] max-w-xs py-3.5 px-6 text-lg sm:text-2xl"
            >
              Lanjut
            </ChunkyButton>
          )}
        </div>
      </section>
    </AppShellLayout>
  );
}
