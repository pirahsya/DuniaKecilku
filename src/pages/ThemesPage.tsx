import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { ThemeCard } from '../components/theme/ThemeCard';
import { ThemeIntroPanel } from '../components/theme/ThemeIntroPanel';
import { THEMES } from '../data/themes';
import { useAudio } from '../hooks/useAudio';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';
import type { ThemeDefinition } from '../types/theme';

export function ThemesPage() {
  const navigate = useNavigate();
  const { startTheme } = useSessionFlow();
  const { playSfx, playNarration } = useAudio();
  const [selectedTheme, setSelectedTheme] = useState<ThemeDefinition | null>(null);
  const [comingSoonHintId, setComingSoonHintId] = useState<string | null>(null);

  const handleSelectTheme = (theme: ThemeDefinition) => {
    if (theme.status !== 'active') {
      playSfx('gentleTry');
      playNarration('tema_segera');
      setComingSoonHintId(theme.id);
      return;
    }
    playSfx('pop');
    setComingSoonHintId(null);
    setSelectedTheme(theme);
  };

  const handleStartSelectedTheme = () => {
    if (!selectedTheme) return;
    playSfx('next');
    startTheme(selectedTheme.id);
    navigate(`/tema/${selectedTheme.id}/materi`);
  };

  return (
    <AppShellLayout
      stage="themes"
      backTo="/"
      audioCueKey={selectedTheme ? selectedTheme.introAudioKey : 'pilih_tema'}
      themeId={selectedTheme?.id}
    >
      <section className="w-full flex flex-col items-center gap-5 sm:gap-6 anim-pop pb-6">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-white/95 px-5 py-3 rounded-full border-4 border-amber-300 shadow-card-soft">
          <BoboMascot mood="normal" sizeClass="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-amber-950">
            Pilih Dunia!
          </h1>
          <AudioControlButton
            cueKey={selectedTheme ? selectedTheme.introAudioKey : 'pilih_tema'}
            themeId={selectedTheme?.id}
            label="Dengarkan ajakan pilih tema"
          />
        </div>

        {comingSoonHintId && (
          <div
            role="status"
            aria-live="polite"
            className="bg-amber-100 border-2 border-amber-300 text-amber-950 px-5 py-2.5 rounded-full text-sm sm:text-base font-semibold shadow-xs anim-pop text-center"
          >
            Tema ini segera hadir! Yuk, pilih tema yang sudah siap dulu.
          </div>
        )}

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {THEMES.map((theme) => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              isSelected={selectedTheme?.id === theme.id}
              onSelect={handleSelectTheme}
            />
          ))}
        </div>

        {selectedTheme && (
          <ThemeIntroPanel
            theme={selectedTheme}
            onStart={handleStartSelectedTheme}
            onClose={() => setSelectedTheme(null)}
          />
        )}
      </section>
    </AppShellLayout>
  );
}
