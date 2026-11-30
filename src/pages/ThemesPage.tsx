import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AudioControlButton } from '../components/common/AudioControlButton';
import { BoboMascot } from '../components/mascot/BoboMascot';
import { ThemeCard } from '../components/theme/ThemeCard';
import { ThemeIntroPanel } from '../components/theme/ThemeIntroPanel';
import { THEMES } from '../data/themes';
import { useSessionFlow } from '../hooks/useSessionFlow';
import { AppShellLayout } from '../layouts/AppShellLayout';
import type { ThemeDefinition } from '../types/theme';

export function ThemesPage() {
  const navigate = useNavigate();
  const { startTheme } = useSessionFlow();
  const [selectedTheme, setSelectedTheme] = useState<ThemeDefinition | null>(null);

  const handleSelectTheme = (theme: ThemeDefinition) => {
    if (theme.status !== 'active') return;
    setSelectedTheme(theme);
  };

  const handleStartSelectedTheme = () => {
    if (!selectedTheme) return;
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
      <section className="w-full flex flex-col items-center gap-6 anim-pop pb-6">
        <div className="flex items-center gap-3 sm:gap-4 bg-white/95 px-5 py-3 rounded-full border-4 border-amber-300 shadow-card-soft">
          <BoboMascot mood="normal" sizeClass="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-amber-950">
            Pilih Tema Belajar
          </h1>
          <AudioControlButton
            cueKey={selectedTheme ? selectedTheme.introAudioKey : 'pilih_tema'}
            themeId={selectedTheme?.id}
            label="Dengarkan ajakan pilih tema"
          />
        </div>

        {selectedTheme && (
          <ThemeIntroPanel
            theme={selectedTheme}
            onStart={handleStartSelectedTheme}
            onClose={() => setSelectedTheme(null)}
          />
        )}

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center">
          {THEMES.map((theme) => (
            <div key={theme.id} className="w-full max-w-sm">
              <ThemeCard
                theme={theme}
                isSelected={selectedTheme?.id === theme.id}
                onSelect={handleSelectTheme}
              />
            </div>
          ))}
        </div>
      </section>
    </AppShellLayout>
  );
}
