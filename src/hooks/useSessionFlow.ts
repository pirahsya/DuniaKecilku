import { useContext } from 'react';
import {
  createThemeResetState,
  SessionFlowContext,
  type SessionFlowContextValue,
} from '../context/sessionFlowContextValue';
import type { SessionFlowState } from '../types/session';

export function useSessionFlow(expectedThemeId?: string): SessionFlowContextValue & {
  themeSession: SessionFlowState;
} {
  const ctx = useContext(SessionFlowContext);
  if (!ctx) {
    throw new Error('useSessionFlow harus digunakan di dalam SessionFlowProvider');
  }

  const themeSession =
    expectedThemeId && ctx.state.activeThemeId !== expectedThemeId
      ? createThemeResetState(expectedThemeId)
      : ctx.state;

  return {
    ...ctx,
    themeSession,
  };
}
