import { useContext } from 'react';
import { AudioContext, type AudioContextValue } from '../context/audioContextValue';

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio harus digunakan di dalam AudioProvider');
  }
  return ctx;
}
