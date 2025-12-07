export type QuestionType =
  | 'single_choice'
  | 'multiple_choice'
  | 'text'
  | 'textarea'
  | 'rating'
  | 'matrix'
  | 'ranking'
  | 'date'
  | 'file_upload'
  | 'slider'
  | 'nps';

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
}

export interface MatrixRow {
  id: string;
  label: string;
}

export interface MatrixColumn {
  id: string;
  label: string;
  value: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  required: boolean;
  options?: QuestionOption[];
  matrixRows?: MatrixRow[];
  matrixColumns?: MatrixColumn[];
  minValue?: number;
  maxValue?: number;
  step?: number;
  minLabel?: string;
  maxLabel?: string;
  placeholder?: string;
  maxFiles?: number;
  acceptedFileTypes?: string[];
}

export interface Survey {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
}

export interface SurveyResponse {
  surveyId: string;
  answers: Record<string, unknown>;
  submittedAt: string;
}

export interface User {
  id: string;
  username: string;
  avatar?: string;
  email?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
