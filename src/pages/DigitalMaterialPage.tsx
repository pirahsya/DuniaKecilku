import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';

export function DigitalMaterialPage() {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { themeSession, setMaterialIndex } = useSessionFlow(themeId);

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const totalItems = theme.materials.length;
  const currentIndex = Math.min(themeSession.materialIndex, Math.max(0, totalItems - 1));
  const currentItem = theme.materials[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex >= totalItems - 1;

  return (
    <AppShellLayout
      stage="material"
      themeId={theme.id}
      backTo="/tema"
      audioCueKey={currentItem ? currentItem.audioKey : theme.introAudioKey}
    >
      <section className="w-full max-w-3xl flex flex-col items-center gap-5 anim-pop pb-6">
        {/* Indikator titik halaman materi */}
        <div
          className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full border-4 border-white shadow-sm"
          role="group"
          aria-label="Halaman materi digital"
        >
          {theme.materials.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMaterialIndex(theme.id, idx)}
              aria-label={`Buka ${item.label}`}
              aria-current={idx === currentIndex ? 'page' : undefined}
              className={`btn-chunky h-5 rounded-full border-2 transition-all ${
                idx === currentIndex
                  ? 'w-10 bg-amber-400 border-amber-600'
                  : 'w-5 bg-amber-100 border-amber-300'
              }`}
            />
          ))}
        </div>

        {/* Kerangka kartu materi */}
        <div
          className={`w-full rounded-[2rem] border-4 p-6 sm:p-8 shadow-card-soft flex flex-col items-center text-center gap-4 ${theme.accent.cardBgClass} ${theme.accent.cardBorderClass}`}
        >
          <div className="flex items-center gap-3">
            <BoboMascot mood="happy" sizeClass="w-20 h-20 sm:w-24 sm:h-24" />
            <div className="text-left">
              <span className="text-xs font-bold uppercase tracking-wide text-emerald-800 bg-white/85 px-3 py-1 rounded-full">
                Materi Digital • {theme.title}
              </span>
              <h1 className="mt-1 text-2xl sm:text-4xl font-bold text-amber-950">
                {currentItem ? currentItem.label : 'Slot Materi'}
              </h1>
            </div>
          </div>

          <div className="w-full max-w-md h-44 sm:h-52 rounded-3xl bg-white/85 border-4 border-dashed border-amber-300 flex flex-col items-center justify-center p-4 gap-2">
            <span className="text-sm font-bold text-amber-900">
              Slot Ilustrasi Materi Interaktif
            </span>
            <p className="text-xs sm:text-sm text-amber-800/80">
              {currentItem?.placeholderCaption}
            </p>
          </div>

          {currentItem && (
            <div className="flex items-center gap-3">
              <AudioControlButton
                cueKey={currentItem.audioKey}
                themeId={theme.id}
                label={`Dengarkan ${currentItem.label}`}
              />
              <span className="text-sm font-semibold text-amber-900">
                Kontrol suara narasi (placeholder)
              </span>
            </div>
          )}
        </div>

        {/* Navigasi antarbagian materi */}
        <div className="w-full flex items-center justify-between gap-4">
          <ChunkyButton
            tone="amber"
            disabled={isFirst}
            onClick={() => setMaterialIndex(theme.id, currentIndex - 1)}
            className="px-6 py-3.5 text-lg"
          >
            Sebelumnya
          </ChunkyButton>

          {isLast ? (
            <ChunkyButton
              tone="emerald"
              onClick={() => navigate(`/tema/${theme.id}/main`)}
              className="px-8 py-3.5 text-xl"
            >
              Ayo main!
            </ChunkyButton>
          ) : (
            <ChunkyButton
              tone="sky"
              onClick={() => setMaterialIndex(theme.id, currentIndex + 1)}
              className="px-8 py-3.5 text-xl"
            >
              Lanjut
            </ChunkyButton>
          )}
        </div>
      </section>
    </AppShellLayout>
  );
}
