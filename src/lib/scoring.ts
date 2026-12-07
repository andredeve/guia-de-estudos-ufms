import type { Discipline, ErrorReason, SimulationMode } from '../types/database';

export const UFMS_EXAM_TOTAL_QUESTIONS = 60;
export const UFMS_EXAM_MAX_POINTS = 100;
export const UFMS_EXAM_DURATION_SECONDS = 4 * 60 * 60; // 4 horas

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function formatDateBR(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(iso));
}

export function formatDateTimeBR(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

export const SIMULATION_MODE_LABELS: Record<SimulationMode, string> = {
  ufms_real: 'Prova Real UFMS',
  high_weight: 'Foco Peso 2',
  topic_fixation: 'Fixação por Tópico',
  error_notebook: 'Caderno de Erros',
  custom: 'Simulado Personalizado',
};

export const DIFFICULTY_LABELS: Record<'easy' | 'medium' | 'hard', { label: string; className: string }> = {
  easy: { label: 'Fácil', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  medium: { label: 'Média', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  hard: { label: 'Difícil', className: 'bg-rose-50 text-rose-700 border-rose-200' },
};

export const ERROR_REASON_LABELS: Record<ErrorReason, string> = {
  lacuna_teorica: 'Lacuna teórica',
  interpretacao: 'Interpretação do enunciado',
  desatencao: 'Desatenção / Leitura rápida',
  pegadinha_banca: 'Pegadinha da banca',
  chute: 'Chute / Dúvida entre 2',
};

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDisciplinePointsLabel(d: Pick<Discipline, 'question_count' | 'weight' | 'max_points'>): string {
  return `${d.question_count}q • Peso ${Number(d.weight)} (${Number(d.max_points)} pts)`;
}
