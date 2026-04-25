export enum QuestionType {
  MULTIPLE_CHOICE = 'Pilihan Ganda',
  FILL_IN = 'Isian',
  ESSAY = 'Essai'
}

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[]; // Only for Multiple Choice
  answer: string;
  explanation?: string;
}

export interface BlueprintItem {
  id: number;
  competence: string;
  indicator: string;
  questionNumbers: number[];
  level: 'L1' | 'L2' | 'L3'; // Knowledge, Application, Reasoning
}

export interface ExamData {
  title: string;
  subject: string;
  grade: string;
  timeLimit: string;
  questions: Question[];
  blueprint: BlueprintItem[];
}
