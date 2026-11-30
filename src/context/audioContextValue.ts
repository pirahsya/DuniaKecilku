import { createContext } from 'react';
import type { AudioStateSnapshot, SfxId } from '../types/audio';

export interface AudioContextValue extends AudioStateSnapshot {
  isCueReady: (cueKey: string, themeId?: string | null) => boolean;
  playNarration: (cueKey: string, themeId?: string | null) => void;
  pauseNarration: () => void;
  stopNarration: () => void;
  playSfx: (sfxId: SfxId) => void;
  toggleBgm: () => void;
}

export const AudioContext = createContext<AudioContextValue | null>(null);
