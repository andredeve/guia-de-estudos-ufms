import type { OptionKey, QuestionOption } from './database';
import type { EditalDisciplineCode } from '../data/ufmsEditalChecklist';

export type PastExamId = 'ufms-2022-gps' | 'ufgd-2025-infra';

export type PastExamRelevance = 'direct' | 'partial' | 'outside';

export interface PastExamPassage {
  id: string;
  title: string;
  subtitle?: string;
  questionNumbers: number[];
  contentMarkdown: string;
  sourceCitation?: string;
}

export interface PastExamQuestion {
  id: string;
  examId: PastExamId;
  number: number;
  sectionTitle: string;
  mappedDiscipline: EditalDisciplineCode | null;
  weight: number;
  editalRelevance: PastExamRelevance;
  editalRelevanceNote?: string;
  relatedChecklistIds: string[];
  passageId?: string;
  statement: string;
  imageUrl?: string;
  imageCaption?: string;
  options: QuestionOption[];
  correctOption: OptionKey | null;
  isAnnulled: boolean;
  annulmentNote?: string;
  commentary: string;
  legalOrNormativeRef?: string;
  tags: string[];
}

export interface PastExamSectionSummary {
  title: string;
  range: string;
  count: number;
  relevance: PastExamRelevance;
}

export interface PastExamMeta {
  id: PastExamId;
  shortTitle: string;
  title: string;
  institution: string;
  banca: string;
  year: number;
  applicationDate: string;
  answerKeyRef: string;
  cargoCode: string;
  cargoName: string;
  totalQuestions: number;
  validQuestions: number;
  annulledNumbers: number[];
  durationSeconds: number;
  badgeColor: string;
  relevanceSummary: string;
  sections: PastExamSectionSummary[];
}

export interface PastExamData {
  meta: PastExamMeta;
  passages: PastExamPassage[];
  questions: PastExamQuestion[];
}
