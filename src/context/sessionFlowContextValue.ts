import { createContext } from 'react';
import type { SessionFlowAction, SessionFlowState } from '../types/session';

export interface SessionFlowContextValue {
  state: SessionFlowState;
  startTheme: (themeId: string) => void;
  setMaterialIndex: (themeId: string, index: number) => void;
  setDigitalQuizIndex: (themeId: string, index: number) => void;
  setFollowUpIndex: (themeId: string, index: number) => void;
  toggleExploredStep: (themeId: string, stepId: string) => void;
  resetThemeSession: (themeId: string | null) => void;
}

export const INITIAL_SESSION_STATE: SessionFlowState = {
  activeThemeId: null,
  materialIndex: 0,
  digitalQuizIndex: 0,
  followUpIndex: 0,
  exploredStepIds: [],
};

export function createThemeResetState(themeId: string | null): SessionFlowState {
  return {
    activeThemeId: themeId,
    materialIndex: 0,
    digitalQuizIndex: 0,
    followUpIndex: 0,
    exploredStepIds: [],
  };
}

export function sessionFlowReducer(
  state: SessionFlowState,
  action: SessionFlowAction,
): SessionFlowState {
  switch (action.type) {
    case 'START_THEME':
      return createThemeResetState(action.themeId);

    case 'RESET_THEME_SESSION':
      return createThemeResetState(action.themeId);

    case 'SET_MATERIAL_INDEX': {
      const base =
        state.activeThemeId === action.themeId
          ? state
          : createThemeResetState(action.themeId);
      return {
        ...base,
        materialIndex: Math.max(0, action.index),
      };
    }

    case 'SET_DIGITAL_QUIZ_INDEX': {
      const base =
        state.activeThemeId === action.themeId
          ? state
          : createThemeResetState(action.themeId);
      return {
        ...base,
        digitalQuizIndex: Math.max(0, action.index),
      };
    }

    case 'SET_FOLLOW_UP_INDEX': {
      const base =
        state.activeThemeId === action.themeId
          ? state
          : createThemeResetState(action.themeId);
      return {
        ...base,
        followUpIndex: Math.max(0, action.index),
      };
    }

    case 'TOGGLE_EXPLORED_STEP': {
      const base =
        state.activeThemeId === action.themeId
          ? state
          : createThemeResetState(action.themeId);
      const exists = base.exploredStepIds.includes(action.stepId);
      return {
        ...base,
        exploredStepIds: exists
          ? base.exploredStepIds.filter((id) => id !== action.stepId)
          : [...base.exploredStepIds, action.stepId],
      };
    }
  }
}

export const SessionFlowContext = createContext<SessionFlowContextValue | null>(null);
