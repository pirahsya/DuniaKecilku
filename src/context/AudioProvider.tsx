import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getAudioCueByKey } from '../data/themes';
import { AUDIO_CONFIG } from '../services/audio/audioConfig';
import { bgmService } from '../services/audio/bgmService';
import { narrationService } from '../services/audio/narrationService';
import { sfxService } from '../services/audio/sfxService';
import type { NarrationStatus, SfxId } from '../types/audio';
import { AudioContext } from './audioContextValue';

interface AudioProviderProps {
  children: ReactNode;
}

export function AudioProvider({ children }: AudioProviderProps) {
  const [narrationStatus, setNarrationStatus] =
    useState<NarrationStatus>('idle');
  const [activeCueKey, setActiveCueKey] = useState<string | null>(null);
  const [failedCueKeys, setFailedCueKeys] = useState<string[]>([]);
  const [isBgmEnabled, setIsBgmEnabled] = useState(false);

  const handleStatusChange = useCallback(
    (status: NarrationStatus, cueKey: string | null) => {
      bgmService.setDucked(status === 'playing');
      setNarrationStatus(status);
      setActiveCueKey(cueKey);
    },
    [],
  );

  const handleFailedCue = useCallback((cueKey: string) => {
    setFailedCueKeys((prev) =>
      prev.includes(cueKey) ? prev : [...prev, cueKey],
    );
  }, []);

  const isCueReady = useCallback(
    (cueKey: string, themeId?: string | null) => {
      if (failedCueKeys.includes(cueKey)) return false;
      const cue = getAudioCueByKey(cueKey, themeId);
      return narrationService.isCuePlayable(cue);
    },
    [failedCueKeys],
  );

  const stopNarration = useCallback(() => {
    narrationService.stop({
      onStatusChange: handleStatusChange,
    });
  }, [handleStatusChange]);

  const pauseNarration = useCallback(() => {
    narrationService.pause({
      onStatusChange: handleStatusChange,
    });
  }, [handleStatusChange]);

  const playNarration = useCallback(
    (cueKey: string, themeId?: string | null) => {
      const cue = getAudioCueByKey(cueKey, themeId);
      narrationService.toggleOrPlay(cue, {
        onStatusChange: handleStatusChange,
        onFailed: handleFailedCue,
      });
    },
    [handleFailedCue, handleStatusChange],
  );

  const playSfx = useCallback((sfxId: SfxId) => {
    sfxService.play(sfxId);
  }, []);

  const toggleBgm = useCallback(() => {
    setIsBgmEnabled((prev) => bgmService.setEnabled(!prev));
  }, []);

  // Hentikan narasi otomatis dan jeda BGM bila tab browser disembunyikan
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        narrationService.stop({ onStatusChange: handleStatusChange });
      }
      bgmService.setTabHidden(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [handleStatusChange]);

  const value = useMemo(
    () => ({
      narrationMode: AUDIO_CONFIG.narrationMode,
      narrationStatus,
      isSpeaking: narrationStatus === 'playing',
      activeCueKey,
      isBgmEnabled,
      isCueReady,
      playNarration,
      pauseNarration,
      stopNarration,
      playSfx,
      toggleBgm,
    }),
    [
      narrationStatus,
      activeCueKey,
      isBgmEnabled,
      isCueReady,
      playNarration,
      pauseNarration,
      stopNarration,
      playSfx,
      toggleBgm,
    ],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}
