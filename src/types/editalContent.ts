import type { OptionKey, QuestionOption, ReviewChecklistItem } from './database';

export type EditalStudyTab = 'theory' | 'video' | 'review' | 'questions';

export interface EditalFlashcard {
  id: string;
  front: string;
  back: string;
}

export interface EditalItemQuestion {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  source: string;
  statement: string;
  options: QuestionOption[];
  correct_option: OptionKey;
  general_commentary: string;
  legal_or_normative_ref?: string;
  tags: string[];
}

export interface EditalItemReview {
  /** Pontos-chave para revisão relâmpago (1 minuto) */
  summaryBullets: string[];
  /** Estrutura hierárquica em bullets Markdown */
  mindMapMarkdown: string;
  /** Pegadinhas clássicas de prova (estilo FAPEC/UFMS) */
  examTraps: string[];
  /** Checklist de revisão ativa */
  checklist: ReviewChecklistItem[];
  /** Flashcards interativos frente/verso */
  flashcards: EditalFlashcard[];
}

export interface EditalItemContent {
  itemId: string;
  readingTimeMinutes: number;
  keywords: string[];
  /** Teoria estruturada em Markdown GFM (sem LaTeX com $, usar símbolos Unicode) */
  theoryMarkdown: string;
  review: EditalItemReview;
  /** 3 questões comentadas alternativa por alternativa (A–E) */
  questions: EditalItemQuestion[];
}

export type EditalContentMap = Record<string, EditalItemContent>;
