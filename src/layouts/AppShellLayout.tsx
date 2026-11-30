import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { StorybookBackground } from '../components/layout/StorybookBackground';
import { TopBar } from '../components/layout/TopBar';
import { useAudio } from '../hooks/useAudio';
import type { LearningStage } from '../types/session';

interface AppShellLayoutProps {
  stage: LearningStage;
  themeId?: string;
  backTo?: string;
  audioCueKey: string;
  children: ReactNode;
}

export function AppShellLayout({
  stage,
  themeId,
  backTo,
  audioCueKey,
  children,
}: AppShellLayoutProps) {
  const location = useLocation();
  const { stopNarration } = useAudio();

  // Hentikan narasi yang sedang berjalan setiap kali pengguna berpindah rute
  useEffect(() => {
    return () => {
      stopNarration();
    };
  }, [location.pathname, stopNarration]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <StorybookBackground />

      <div className="relative z-10 min-h-screen flex flex-col">
        <TopBar
          stage={stage}
          themeId={themeId}
          backTo={backTo}
          audioCueKey={audioCueKey}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 flex flex-col items-center justify-center">
          {children}
        </main>
      </div>
    </div>
  );
}
