import type { EditalDisciplineCode } from '../data/ufmsEditalChecklist';

export const DISCIPLINE_UUID_MAP: Record<EditalDisciplineCode, string> = {
  ESP: '10000000-0000-4000-8000-000000000001',
  LEG: '10000000-0000-4000-8000-000000000002',
  RLM: '10000000-0000-4000-8000-000000000003',
  POR: '10000000-0000-4000-8000-000000000004',
  ING: '10000000-0000-4000-8000-000000000005',
};

const DISCIPLINE_NUM: Record<string, string> = {
  esp: '01',
  leg: '02',
  rlm: '03',
  por: '04',
  ing: '05',
};

function parseItemParts(itemId: string): { dd: string; mm: string; ss: string } {
  const parts = itemId.toLowerCase().split('-');
  const dd = DISCIPLINE_NUM[parts[0]];
  if (!dd) throw new Error(`Prefixo de disciplina desconhecido em itemId: ${itemId}`);
  const mmNum = Number(parts[1]);
  const ssNum = parts[2] ? Number(parts[2]) : 0;
  if (!Number.isInteger(mmNum) || mmNum < 0 || mmNum > 99) {
    throw new Error(`Número principal inválido em itemId: ${itemId}`);
  }
  if (!Number.isInteger(ssNum) || ssNum < 0 || ssNum > 99) {
    throw new Error(`Subnúmero inválido em itemId: ${itemId}`);
  }
  return {
    dd,
    mm: String(mmNum).padStart(2, '0'),
    ss: String(ssNum).padStart(2, '0'),
  };
}

/**
 * Gera UUID determinístico (RFC 4122) para o tópico pai (grupo do edital).
 * Prefixo 51000000 não colide com os UUIDs do seed inicial (1000/2000/3000/4000).
 */
export function getEditalGroupTopicUuid(
  disciplineCode: EditalDisciplineCode,
  groupIndex1Based: number,
): string {
  const dd = DISCIPLINE_NUM[disciplineCode.toLowerCase()];
  const gg = String(groupIndex1Based).padStart(2, '0');
  return `51000000-0000-4000-8000-0000${dd}${gg}0000`;
}

/** UUID determinístico para cada item do checklist na tabela `topics`. */
export function getEditalItemTopicUuid(itemId: string): string {
  const { dd, mm, ss } = parseItemParts(itemId);
  return `52000000-0000-4000-8000-0000${dd}${mm}${ss}00`;
}

/** UUID determinístico para cada resumo na tabela `summaries`. */
export function getEditalItemSummaryUuid(itemId: string): string {
  const { dd, mm, ss } = parseItemParts(itemId);
  return `53000000-0000-4000-8000-0000${dd}${mm}${ss}00`;
}

/** UUID determinístico para cada questão (1-based) na tabela `questions`. */
export function getEditalQuestionUuid(itemId: string, questionNumber1Based: number): string {
  const { dd, mm, ss } = parseItemParts(itemId);
  const qq = String(questionNumber1Based).padStart(2, '0');
  return `54000000-0000-4000-8000-0000${dd}${mm}${ss}${qq}`;
}
