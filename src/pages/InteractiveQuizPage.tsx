import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ConfettiBurst } from '../components/activity/ConfettiBurst';
import {
  QuizOptionCard,
  type OptionVisualState,
} from '../components/activity/QuizOptionCard';
import { StarProgressBar } from '../components/activity/StarProgressBar';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { IllustrationRenderer } from '../components/common/IllustrationRenderer';
import { BoboMascot, type BoboMood } from '../components/mascot/BoboMascot';
import { getThemeById } from '../data/themes';
import { useAudio } from '../hooks/useAudio';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';
import type { MaterialItem, QuizRound, ThemeDefinition } from '../types/theme';

interface InteractiveQuizPageProps {
  mode: 'digital_quiz' | 'follow_up';
}

interface QuizRoundViewProps {
  mode: 'digital_quiz' | 'follow_up';
  theme: ThemeDefinition;
  round: QuizRound;
  roundIndex: number;
  totalRounds: number;
  onRoundComplete: () => void;
}

const PRAISE_KEYS = ['benar_1', 'benar_2', 'benar_3'] as const;
const TRY_AGAIN_KEYS = ['coba_lagi_1', 'coba_lagi_2'] as const;

function QuizRoundView({
  mode,
  theme,
  round,
  roundIndex,
  totalRounds,
  onRoundComplete,
}: QuizRoundViewProps) {
  const { playSfx, playNarration } = useAudio();
  const [locked, setLocked] = useState(false);
  const [boboMood, setBoboMood] = useState<BoboMood>('normal');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [correctId, setCorrectId] = useState<string | null>(null);
  const [wobbleId, setWobbleId] = useState<string | null>(null);
  const [triedIds, setTriedIds] = useState<string[]>([]);

  const advanceTimerRef = useRef<number | null>(null);
  const wobbleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      if (wobbleTimerRef.current !== null) {
        window.clearTimeout(wobbleTimerRef.current);
      }
    };
  }, []);

  const optionItems = round.optionIds
    .map((id) => theme.materials.find((item) => item.id === id))
    .filter((item): item is MaterialItem => Boolean(item));

  const handleSelectOption = (selectedId: string) => {
    if (locked) return;

    if (selectedId === round.correctOptionId) {
      setLocked(true);
      setCorrectId(selectedId);
      setWobbleId(null);
      setBoboMood('excited');
      setFeedbackBanner('Yeay, betul sekali! Hebat!');

      playSfx(
        mode === 'follow_up' && roundIndex === totalRounds - 1
          ? 'fanfare'
          : 'correct',
      );
      const praiseKey = PRAISE_KEYS[roundIndex % PRAISE_KEYS.length];
      playNarration(praiseKey);

      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        onRoundComplete();
      }, 1150);
    } else {
      setBoboMood('encourage');
      setFeedbackBanner('Hampir benar! Yuk, coba lagi, ya!');
      setTriedIds((prev) =>
        prev.includes(selectedId) ? prev : [...prev, selectedId],
      );

      if (wobbleTimerRef.current !== null) {
        window.clearTimeout(wobbleTimerRef.current);
      }
      setWobbleId(null);
      window.requestAnimationFrame(() => {
        setWobbleId(selectedId);
      });
      wobbleTimerRef.current = window.setTimeout(() => {
        setWobbleId(null);
        wobbleTimerRef.current = null;
      }, 600);

      playSfx('gentleTry');
      const tryKey = TRY_AGAIN_KEYS[triedIds.length % TRY_AGAIN_KEYS.length];
      playNarration(tryKey);
    }
  };

  const getVisualState = (itemId: string): OptionVisualState => {
    if (correctId === itemId) return 'correct';
    if (wobbleId === itemId) return 'wobble';
    if (triedIds.includes(itemId)) return 'tried';
    return 'idle';
  };

  return (
    <div className="w-full max-w-4xl flex flex-col items-center gap-4 sm:gap-6 anim-pop pb-6">
      <ConfettiBurst active={Boolean(correctId)} />

      <StarProgressBar
        total={totalRounds}
        completedCount={correctId ? roundIndex + 1 : roundIndex}
      />

      {/* Kartu pertanyaan Bobo + petunjuk visual (untuk aktivitas lanjutan) + tombol audio */}
      <div className="w-full max-w-2xl bg-white/95 border-4 border-sky-300 rounded-[2rem] p-4 sm:p-5 shadow-card-soft flex flex-col sm:flex-row items-center gap-4">
        {mode === 'follow_up' && round.clueIllustrationId ? (
          <div className="flex items-center gap-3 shrink-0">
            <IllustrationRenderer
              id={round.clueIllustrationId}
              className="w-28 h-24 sm:w-36 sm:h-28"
            />
            <BoboMascot
              mood={boboMood}
              sizeClass="w-16 h-16 sm:w-20 sm:h-20 shrink-0"
            />
          </div>
        ) : (
          <BoboMascot
            mood={boboMood}
            sizeClass="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
          />
        )}

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
            <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-sky-100 text-sky-900">
              {mode === 'follow_up' ? 'Aktivitas Lanjutan' : 'Permainan Digital'} •{' '}
              {roundIndex + 1}/{totalRounds}
            </span>
            {mode === 'follow_up' && round.clueLabel && (
              <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                {round.clueLabel}
              </span>
            )}
          </div>

          <h1
            aria-live="polite"
            className="text-xl sm:text-3xl font-bold text-amber-950 leading-snug"
          >
            {feedbackBanner ?? round.promptHint}
          </h1>
        </div>

        <AudioControlButton
          cueKey={round.audioKey}
          themeId={theme.id}
          label="Dengarkan pertanyaan"
          sizeClass="w-14 h-14 sm:w-16 sm:h-16"
          showStatusLabel
        />
      </div>

      {/* Pilihan Gambar Besar Ramah Sentuhan */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {optionItems.map((item) => (
          <QuizOptionCard
            key={item.id}
            item={item}
            visualState={getVisualState(item.id)}
            disabled={locked}
            onSelect={handleSelectOption}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Halaman aktivitas interaktif berbasis pilihan untuk:
 * 1) Permainan Digital (/tema/:themeId/main)
 * 2) Aktivitas Lanjutan (/tema/:themeId/lanjutan)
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

  const handleRoundComplete = () => {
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
      {currentRound && (
        <QuizRoundView
          key={`${mode}-${theme.id}-${currentRound.id}`}
          mode={mode}
          theme={theme}
          round={currentRound}
          roundIndex={safeIndex}
          totalRounds={totalRounds}
          onRoundComplete={handleRoundComplete}
        />
      )}
    </AppShellLayout>
  );
}
