import { useState } from 'react';
import { AcronymText } from '../common/AcronymText';
import { MarkdownWithAcronyms } from '../common/MarkdownWithAcronyms';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useRecordAttempt } from '../../hooks/useSimulations';
import { DIFFICULTY_LABELS } from '../../lib/scoring';
import type { OptionKey, Question } from '../../types/database';

interface FixationQuizProps {
  questions: Question[];
  context?: 'fixation' | 'error_review';
  discipline?: string | null;
  onAttemptRecorded?: (questionId: string, isCorrect: boolean) => void;
}

export function FixationQuiz({
  questions,
  context = 'fixation',
  discipline,
  onAttemptRecorded,
}: FixationQuizProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const recordAttempt = useRecordAttempt();

  if (questions.length === 0) {
    return (
      <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
        <h3 className="text-sm font-bold text-slate-700 mt-3">
          Nenhuma questão de fixação cadastrada para este tópico ainda
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Você pode inserir novas questões diretamente na tabela <code>questions</code> do Supabase vinculadas a este tópico.
        </p>
      </div>
    );
  }

  const current = questions[Math.min(index, questions.length - 1)];
  const selected = answers[current.id] ?? null;
  const isAnswered = Boolean(submitted[current.id]);
  const isCorrect = selected === current.correct_option;
  const diffMeta = DIFFICULTY_LABELS[current.difficulty];

  const handleConfirm = async () => {
    if (!selected || isAnswered) return;
    setSubmitted((prev) => ({ ...prev, [current.id]: true }));
    try {
      await recordAttempt.mutateAsync({
        question_id: current.id,
        selected_option: selected,
        context,
      });
      onAttemptRecorded?.(current.id, selected === current.correct_option);
    } catch {
      // erro já tratado pela UI / React Query
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setSubmitted({});
    setIndex(0);
  };

  const answeredCount = Object.keys(submitted).length;
  const correctCount = questions.filter((q) => submitted[q.id] && answers[q.id] === q.correct_option).length;

  return (
    <div className="space-y-4">
      {/* Barra superior da bateria */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100/80 border border-slate-200 rounded-xl px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <span>
            Questão {index + 1} de {questions.length}
          </span>
          <span className={`px-2 py-0.5 rounded-full border ${diffMeta.className}`}>
            {diffMeta.label}
          </span>
          <span className="text-slate-400 hidden sm:inline">•</span>
          <span className="text-slate-500 hidden sm:inline">{current.source}</span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold text-slate-600">
            Placar: <strong className="text-emerald-700">{correctCount}</strong>/{answeredCount}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Refazer
            </button>
          )}
        </div>
      </div>

      {/* Enunciado */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="prose prose-sm max-w-none text-slate-800 font-medium leading-relaxed">
          <MarkdownWithAcronyms discipline={discipline}>{current.statement}</MarkdownWithAcronyms>
        </div>

        {/* Alternativas A-E */}
        <div className="mt-5 space-y-2.5">
          {current.options.map((opt) => {
            const isSelected = selected === opt.key;
            const isRightOption = opt.key === current.correct_option;

            let cardStyle = 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30';
            if (isAnswered) {
              if (isRightOption) {
                cardStyle = 'border-emerald-500 bg-emerald-50/70';
              } else if (isSelected && !isRightOption) {
                cardStyle = 'border-rose-400 bg-rose-50/70';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50/60 opacity-90';
              }
            } else if (isSelected) {
              cardStyle = 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600';
            }

            return (
              <div
                key={opt.key}
                onClick={() => {
                  if (!isAnswered) {
                    setAnswers((prev) => ({ ...prev, [current.id]: opt.key }));
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && !isAnswered) {
                    setAnswers((prev) => ({ ...prev, [current.id]: opt.key }));
                  }
                }}
                className={`p-3.5 rounded-xl border transition ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${cardStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isAnswered && isRightOption
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isSelected && !isRightOption
                          ? 'bg-rose-600 text-white'
                          : isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-800 leading-relaxed">
                      <AcronymText text={opt.text} discipline={discipline} />
                    </p>
                    {isAnswered && (
                      <div
                        className={`mt-2 text-xs leading-relaxed pt-2 border-t ${
                          isRightOption
                            ? 'border-emerald-200 text-emerald-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        <strong className={isRightOption ? 'text-emerald-700' : 'text-rose-700'}>
                          {isRightOption ? 'Justificativa (Correta): ' : 'Por que está incorreta: '}
                        </strong>
                        <AcronymText text={opt.explanation} discipline={discipline} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ações e Feedback Geral */}
        {!isAnswered ? (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              disabled={!selected || recordAttempt.isPending}
              onClick={() => void handleConfirm()}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold transition shadow-sm"
            >
              Responder e Ver Gabarito Comentado
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="text-sm">
                <div className="font-bold">
                  {isCorrect
                    ? 'Resposta correta! Excelente fixação.'
                    : `Você marcou ${selected}, mas o gabarito é ${current.correct_option}.`}
                </div>
                {!isCorrect && (
                  <div className="text-xs mt-1 flex items-center gap-1.5 text-rose-800">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    Esta questão foi adicionada automaticamente ao seu <strong>Caderno de Erros</strong> (repetição espaçada).
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-sm text-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1">
                Comentário Estratégico da Prova
              </div>
              <p className="leading-relaxed">
                <AcronymText text={current.general_commentary} discipline={discipline} />
              </p>
              {current.legal_or_normative_ref && (
                <p className="text-xs text-blue-700 font-semibold mt-2">
                  Fundamento / Referência:{' '}
                  <AcronymText text={current.legal_or_normative_ref} discipline={discipline} />
                </p>
              )}
            </div>
          </div>
        )}

        {/* Navegação entre questões */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>
          <button
            type="button"
            disabled={index >= questions.length - 1}
            onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white disabled:opacity-40"
          >
            Próxima
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
