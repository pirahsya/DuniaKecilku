export type LearningStage =
  | 'home'
  | 'themes'
  | 'material'
  | 'digital_quiz'
  | 'real_world'
  | 'follow_up'
  | 'celebration';

export interface SessionFlowState {
  activeThemeId: string | null;
  materialIndex: number;
  digitalQuizIndex: number;
  followUpIndex: number;
  exploredStepIds: string[];
}

export type SessionFlowAction =
  | { type: 'START_THEME'; themeId: string }
  | { type: 'SET_MATERIAL_INDEX'; themeId: string; index: number }
  | { type: 'SET_DIGITAL_QUIZ_INDEX'; themeId: string; index: number }
  | { type: 'SET_FOLLOW_UP_INDEX'; themeId: string; index: number }
  | { type: 'TOGGLE_EXPLORED_STEP'; themeId: string; stepId: string }
  | { type: 'RESET_THEME_SESSION'; themeId: string | null };
