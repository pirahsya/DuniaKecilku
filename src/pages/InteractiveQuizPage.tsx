import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { ChunkyButton } from '../components/common/ChunkyButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';

interface InteractiveQuizPageProps {
  mode: 'digital_quiz' | 'follow_up';
}

/**
 * Kerangka halaman aktivitas interaktif berbasis pilihan untuk:
 * 1) Permainan Digital (/tema/:themeId/main)
 * 2) Aktivitas Lanjutan (/tema/:themeId/lanjutan)
 * Logika permainan lengkap akan diisi setelah konten dan ilustrasi final disetujui.
 */
export function InteractiveQuizPage({ mode }: InteractiveQuizPageProps) {
  const { themeId } = useParams<{ themeId: string }>();
  const navigate = useNavigate();
  const theme = getThemeById(themeId);
  const { themeSession, setDigitalQuizIndex, setFollowUpIndex } =
    useSessionFlow(themeId);

  if (!theme || theme.status !== 'active') {
    return <Navigate to="/tema" replace />;
  }

  const isFollowUp = mode === 'follow_up';
  const section = isFollowUp ? theme.followUpActivity : theme.digitalQuiz;
  const activeIndex = isFollowUp
    ? themeSession.followUpIndex
    : themeSession.digitalQuizIndex;

  const totalRounds = section.rounds.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, totalRounds - 1));
  const currentRound = section.rounds[safeIndex];

  const backTo = isFollowUp
    ? `/tema/${theme.id}/eksplorasi`
    : `/tema/${theme.id}/materi`;
  const nextRoute = isFollowUp
    ? `/tema/${theme.id}/selesai`
    : `/tema/${theme.id}/eksplorasi`;

  const setIndex = isFollowUp ? setFollowUpIndex : setDigitalQuizIndex;

  const handleAdvance = () => {
    if (safeIndex < totalRounds - 1) {
      setIndex(theme.id, safeIndex + 1);
    } else {
      navigate(nextRoute);
    }
  };

  return (
    <AppShellLayout
      stage={mode}
      themeId={theme.id}
      backTo={backTo}
      audioCueKey={currentRound ? currentRound.audioKey : theme.introAudioKey}
    >
      <section className="w-full max-w-4xl flex flex-col items-center gap-5 anim-pop pb-6">
        <div className="bg-white/90 px-5 py-2 rounded-full border-4 border-amber-300 shadow-sm text-sm font-bold text-amber-900">
          {section.title} • Ronde {safeIndex + 1} dari {Math.max(1, totalRounds)}
        </div>

        <div className="w-full max-w-2xl bg-white/95 border-4 border-sky-300 rounded-[2rem] p-5 shadow-card-soft flex flex-col sm:flex-row items-center gap-4">
          <BoboMascot mood="normal" sizeClass="w-24 h-24 shrink-0" />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-amber-950">
              {section.title}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-amber-900/85">
              {currentRound?.promptHint}
            </p>
            {isFollowUp && currentRound?.clueLabel && (
              <div className="mt-2 inline-block bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full">
                {currentRound.clueLabel}
              </div>
            )}
          </div>
          {currentRound && (
            <AudioControlButton
              cueKey={currentRound.audioKey}
              themeId={theme.id}
              label="Dengarkan pertanyaan"
            />
          )}
        </div>

        {/* Kerangka pilihan jawaban (placeholder UI) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          {(currentRound?.optionIds ?? []).map((optionId, idx) => (
            <div
              key={optionId}
              className="bg-white/90 border-4 border-dashed border-amber-300 rounded-[1.8rem] p-6 flex flex-col items-center justify-center gap-2 text-center min-h-[140px]"
            >
              <span className="text-base font-bold text-amber-950">
                Slot Pilihan {idx + 1}
              </span>
              <span className="text-xs text-amber-800/75">
                ID referensi: {optionId}
              </span>
            </div>
          ))}
        </div>

        <ChunkyButton
          tone="emerald"
          onClick={handleAdvance}
          className="px-8 py-4 text-xl"
        >
          {isFollowUp ? 'Lanjut ke Penutup' : 'Lanjut ke Aktivitas Nyata'}
        </ChunkyButton>
      </section>
    </AppShellLayout>
  );
}
