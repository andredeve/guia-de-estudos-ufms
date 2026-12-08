import type { PastExamData } from '../../types/pastExams';
import { UFGD_2025_META } from './index';
import { UFGD_2025_PART1_PASSAGES, UFGD_2025_PART1_QUESTIONS } from './ufgd2025Part1';
import { UFGD_2025_PART2_PASSAGES, UFGD_2025_PART2_QUESTIONS } from './ufgd2025Part2';
import { UFGD_2025_PART3_PASSAGES, UFGD_2025_PART3_QUESTIONS } from './ufgd2025Part3';

export const UFGD_2025_EXAM: PastExamData = {
  meta: UFGD_2025_META,
  passages: [
    ...UFGD_2025_PART1_PASSAGES,
    ...UFGD_2025_PART2_PASSAGES,
    ...UFGD_2025_PART3_PASSAGES,
  ],
  questions: [
    ...UFGD_2025_PART1_QUESTIONS,
    ...UFGD_2025_PART2_QUESTIONS,
    ...UFGD_2025_PART3_QUESTIONS,
  ].sort((a, b) => a.number - b.number),
};
