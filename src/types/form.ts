export type QuestionType = 'text' | 'radio' | 'select' | 'checkbox';

export interface Option {
  id: string;
  label: string;
}

export interface Condition {
  questionId: string;
  expectedValue: string;
}

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  options?: Option[];
  condition?: Condition;
}

export interface Form {
  id: string;
  title: string;
  questions: Question[];
}

export interface FormResponse {
  id: string;
  formId: string;
  responses: Record<string, string | string[]>;
  submittedAt: string;
} 