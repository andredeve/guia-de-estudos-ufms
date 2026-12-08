import type { PastExamData, PastExamId, PastExamMeta } from '../../types/pastExams';

export const UFMS_2022_META: PastExamMeta = {
  id: 'ufms-2022-gps',
  shortTitle: 'UFMS 2022 • Gestão de Projetos',
  title: 'Prova Oficial UFMS / FAPEC 2022 — Analista de TI: Gestão de Projetos de Software',
  institution: 'UFMS',
  banca: 'FAPEC',
  year: 2022,
  applicationDate: '13/03/2022',
  answerKeyRef: 'Gabarito Definitivo: Edital nº 33 - PROGEP/UFMS, de 04/04/2022',
  cargoCode: '2002',
  cargoName: 'Analista de Tecnologia da Informação — Gestão de Projetos de Software',
  totalQuestions: 60,
  validQuestions: 59,
  annulledNumbers: [31],
  durationSeconds: 4 * 60 * 60,
  badgeColor: '#2563EB',
  relevanceSummary:
    'Prova anterior exata do mesmo cargo (mesma matriz 60q / 100 pts do Edital 2026: 15 POR, 10 LEG, 5 ING, 10 RLM e 20 ESP). Questões com normas atualizadas (Res. 123→496/2026 e IN 01/2019→IN 94/2022) vêm sinalizadas.',
  sections: [
    { title: 'Língua Portuguesa', range: 'Q01–Q15', count: 15, relevance: 'direct' },
    {
      title: 'Legislação do Servidor, UFMS e Ética',
      range: 'Q16–Q25',
      count: 10,
      relevance: 'partial',
    },
    { title: 'Língua Inglesa', range: 'Q26–Q30', count: 5, relevance: 'direct' },
    { title: 'Raciocínio Lógico', range: 'Q31–Q40', count: 10, relevance: 'direct' },
    {
      title: 'Conhecimentos Específicos (Gestão de Projetos)',
      range: 'Q41–Q60',
      count: 20,
      relevance: 'direct',
    },
  ],
};

export const UFGD_2025_META: PastExamMeta = {
  id: 'ufgd-2025-infra',
  shortTitle: 'UFGD 2025 • Infraestrutura TI',
  title:
    'Prova Oficial UFGD / FAPEC 2025 — Analista de TI: Infraestrutura, Segurança, Redes e Data Center',
  institution: 'UFGD',
  banca: 'FAPEC',
  year: 2025,
  applicationDate: '02/02/2025',
  answerKeyRef: 'Gabarito Definitivo: Edital de Homologação CCP nº 04/UFGD, de 18/02/2025',
  cargoCode: '2002',
  cargoName:
    'Analista de Tecnologia da Informação — Infraestrutura em Segurança da Informação, Redes e Data Center',
  totalQuestions: 50,
  validQuestions: 47,
  annulledNumbers: [19, 36, 39],
  durationSeconds: 4 * 60 * 60,
  badgeColor: '#7C3AED',
  relevanceSummary:
    'Prova mais recente da banca FAPEC para IFES em MS (edital 2024, aplicada em fev/2025). Excelente para treinar o estilo atual de Português e Legislação Federal (Q01–Q14); filtre por "Edital 2026" para pular Dourados/MS e Redes/Hardware.',
  sections: [
    { title: 'Língua Portuguesa', range: 'Q01–Q07', count: 7, relevance: 'direct' },
    {
      title: 'Adm. Pública, Legislação e Ética',
      range: 'Q08–Q14',
      count: 7,
      relevance: 'direct',
    },
    { title: 'Informática', range: 'Q15–Q19', count: 5, relevance: 'outside' },
    {
      title: 'Legislação Educacional e Normas UFGD',
      range: 'Q20–Q23',
      count: 4,
      relevance: 'partial',
    },
    {
      title: 'Conhecimentos Gerais sobre Dourados/MS',
      range: 'Q24–Q25',
      count: 2,
      relevance: 'outside',
    },
    {
      title: 'Conhecimentos Específicos (Infra / Redes / Segurança)',
      range: 'Q26–Q50',
      count: 25,
      relevance: 'outside',
    },
  ],
};

export const PAST_EXAMS_CATALOG: PastExamMeta[] = [UFMS_2022_META, UFGD_2025_META];

const cache = new Map<PastExamId, Promise<PastExamData>>();

export function loadPastExamData(examId: PastExamId): Promise<PastExamData> {
  const hit = cache.get(examId);
  if (hit) return hit;

  const promise =
    examId === 'ufms-2022-gps'
      ? import('./ufms2022').then((m) => m.UFMS_2022_EXAM)
      : import('./ufgd2025').then((m) => m.UFGD_2025_EXAM);

  cache.set(examId, promise);
  return promise;
}
