import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { getAudioCueByKey } from '../data/themes';
import { AUDIO_CONFIG } from '../services/audio/audioConfig';
import { bgmService } from '../services/audio/bgmService';
import { narrationService } from '../services/audio/narrationService';
import { sfxService } from '../services/audio/sfxService';
import type { SfxId } from '../types/audio';
import { AudioContext } from './audioContextValue';

interface AudioProviderProps {
  children: ReactNode;
}

export function AudioProvider({ children }: AudioProviderProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeCueKey, setActiveCueKey] = useState<string | null>(null);
  const [isBgmEnabled, setIsBgmEnabled] = useState(false);

  const isCueReady = useCallback((cueKey: string, themeId?: string | null) => {
    const cue = getAudioCueByKey(cueKey, themeId);
    return narrationService.isCuePlayable(cue);
  }, []);

  const stopNarration = useCallback(() => {
    narrationService.stop();
    bgmService.setDucked(false);
    setIsSpeaking(false);
    setActiveCueKey(null);
  }, []);

  const playNarration = useCallback((cueKey: string, themeId?: string | null) => {
    const cue = getAudioCueByKey(cueKey, themeId);
    const started = narrationService.play(cue, {
      onStart: (key) => {
        bgmService.setDucked(true);
        setIsSpeaking(true);
        setActiveCueKey(key);
      },
      onEnd: () => {
        bgmService.setDucked(false);
        setIsSpeaking(false);
        setActiveCueKey(null);
      },
    });

    if (!started) {
      bgmService.setDucked(false);
      setIsSpeaking(false);
      setActiveCueKey(null);
    }
  }, []);

  const playSfx = useCallback((sfxId: SfxId) => {
    sfxService.play(sfxId);
  }, []);

  const toggleBgm = useCallback(() => {
    setIsBgmEnabled((prev) => bgmService.setEnabled(!prev));
  }, []);

  const value = useMemo(
    () => ({
      narrationMode: AUDIO_CONFIG.narrationMode,
      isSpeaking,
      activeCueKey,
      isBgmEnabled,
      isCueReady,
      playNarration,
      stopNarration,
      playSfx,
      toggleBgm,
    }),
    [
      isSpeaking,
      activeCueKey,
      isBgmEnabled,
      isCueReady,
      playNarration,
      stopNarration,
      playSfx,
      toggleBgm,
    ],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}
