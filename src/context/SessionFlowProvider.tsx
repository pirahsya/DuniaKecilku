import { useCallback, useMemo, useReducer, type ReactNode } from 'react';
import {
  INITIAL_SESSION_STATE,
  SessionFlowContext,
  sessionFlowReducer,
} from './sessionFlowContextValue';

interface SessionFlowProviderProps {
  children: ReactNode;
}

export function SessionFlowProvider({ children }: SessionFlowProviderProps) {
  const [state, dispatch] = useReducer(sessionFlowReducer, INITIAL_SESSION_STATE);

  const startTheme = useCallback((themeId: string) => {
    dispatch({ type: 'START_THEME', themeId });
  }, []);

  const setMaterialIndex = useCallback((themeId: string, index: number) => {
    dispatch({ type: 'SET_MATERIAL_INDEX', themeId, index });
  }, []);

  const setDigitalQuizIndex = useCallback((themeId: string, index: number) => {
    dispatch({ type: 'SET_DIGITAL_QUIZ_INDEX', themeId, index });
  }, []);

  const setFollowUpIndex = useCallback((themeId: string, index: number) => {
    dispatch({ type: 'SET_FOLLOW_UP_INDEX', themeId, index });
  }, []);

  const toggleExploredStep = useCallback((themeId: string, stepId: string) => {
    dispatch({ type: 'TOGGLE_EXPLORED_STEP', themeId, stepId });
  }, []);

  const resetThemeSession = useCallback((themeId: string | null) => {
    dispatch({ type: 'RESET_THEME_SESSION', themeId });
  }, []);

  const value = useMemo(
    () => ({
      state,
      startTheme,
      setMaterialIndex,
      setDigitalQuizIndex,
      setFollowUpIndex,
      toggleExploredStep,
      resetThemeSession,
    }),
    [
      state,
      startTheme,
      setMaterialIndex,
      setDigitalQuizIndex,
      setFollowUpIndex,
      toggleExploredStep,
      resetThemeSession,
    ],
  );

  return (
    <SessionFlowContext.Provider value={value}>
      {children}
    </SessionFlowContext.Provider>
  );
}
