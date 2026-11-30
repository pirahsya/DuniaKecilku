import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { StorybookBackground } from '../components/layout/StorybookBackground';
import { TopBar } from '../components/layout/TopBar';
import { useAudio } from '../hooks/useAudio';
import { bgmService } from '../services/audio/bgmService';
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

  const shouldPauseBgm =
    stage === 'real_world' ||
    stage === 'digital_quiz' ||
    stage === 'follow_up';

  // Jeda BGM otomatis saat aktivitas nyata/offline atau aktivitas fokus kuis
  useEffect(() => {
    bgmService.setFocusPaused(shouldPauseBgm);
  }, [shouldPauseBgm]);

  // Hentikan narasi yang sedang berjalan setiap kali pengguna berpindah rute
  useEffect(() => {
    return () => {
      stopNarration();
    };
  }, [location.pathname, stopNarration]);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <StorybookBackground />

      <div className="relative z-10 min-h-screen flex flex-col">
        <TopBar
          stage={stage}
          themeId={themeId}
          backTo={backTo}
          audioCueKey={audioCueKey}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col items-center justify-center">
          {children}
        </main>
      </div>
    </div>
  );
}
