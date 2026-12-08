import type { EditalDisciplineCode } from '../data/ufmsEditalChecklist';
import type { PastExamId } from '../types/pastExams';

const EXAM_NUM: Record<PastExamId, string> = {
  'ufms-2022-gps': '01',
  'ufgd-2025-infra': '02',
};

const DISC_NUM: Record<EditalDisciplineCode, string> = {
  ESP: '01',
  LEG: '02',
  RLM: '03',
  POR: '04',
  ING: '05',
};

/**
 * Prefixos UUID determinísticos (RFC 4122) exclusivos para Provas Anteriores FAPEC.
 * Não colidem com seed.sql (1000..4000) nem com seed_edital_completo.sql (5100..5400).
 */
export function getPastExamTopicUuid(examId: PastExamId, disc: EditalDisciplineCode): string {
  return `62000000-0000-4000-8000-0000${EXAM_NUM[examId]}${DISC_NUM[disc]}0000`;
}

export function getPastExamQuestionUuid(examId: PastExamId, questionNumber: number): string {
  const qq = String(questionNumber).padStart(3, '0');
  return `64000000-0000-4000-8000-0000${EXAM_NUM[examId]}000${qq}`;
}
