import type { PastExamData } from '../../types/pastExams';
import { UFMS_2022_META } from './index';
import { UFMS_2022_PART1_PASSAGES, UFMS_2022_PART1_QUESTIONS } from './ufms2022Part1';
import { UFMS_2022_PART2_PASSAGES, UFMS_2022_PART2_QUESTIONS } from './ufms2022Part2';
import { UFMS_2022_PART3_PASSAGES, UFMS_2022_PART3_QUESTIONS } from './ufms2022Part3';
import { UFMS_2022_PART4_PASSAGES, UFMS_2022_PART4_QUESTIONS } from './ufms2022Part4';

export const UFMS_2022_EXAM: PastExamData = {
  meta: UFMS_2022_META,
  passages: [
    ...UFMS_2022_PART1_PASSAGES,
    ...UFMS_2022_PART2_PASSAGES,
    ...UFMS_2022_PART3_PASSAGES,
    ...UFMS_2022_PART4_PASSAGES,
  ],
  questions: [
    ...UFMS_2022_PART1_QUESTIONS,
    ...UFMS_2022_PART2_QUESTIONS,
    ...UFMS_2022_PART3_QUESTIONS,
    ...UFMS_2022_PART4_QUESTIONS,
  ].sort((a, b) => a.number - b.number),
};
