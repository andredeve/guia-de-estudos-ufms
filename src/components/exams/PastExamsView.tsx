import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Filter,
  Play,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PAST_EXAMS_CATALOG } from '../../data/pastExams';
import { readPastExamsSummary, type PastExamRunMode } from '../../hooks/usePastExams';
import type { PastExamId, PastExamRelevance } from '../../types/pastExams';
import { PastExamRunner, type RelevanceFilter } from './PastExamRunner';

const SECTION_DOT: Record<PastExamRelevance, string> = {
  direct: 'bg-emerald-500',
  partial: 'bg-amber-500',
  outside: 'bg-slate-300',
};

export function PastExamsView() {
  const { user } = useAuth();
  const [active, setActive] = useState<{
    examId: PastExamId;
    mode: PastExamRunMode;
    relevance: RelevanceFilter;
  } | null>(null);

  const summaryMap = useMemo(() => readPastExamsSummary(user?.id), [user?.id, active]);

  if (active) {
    return (
      <PastExamRunner
        examId={active.examId}
        mode={active.mode}
        initialRelevanceFilter={active.relevance}
        onBack={() => setActive(null)}
        onSwitchMode={(nextMode) =>
          setActive((prev) => (prev ? { ...prev, mode: nextMode } : null))
        }
      />
    );
  }

  const totalQ = PAST_EXAMS_CATALOG.reduce((acc, e) => acc + e.totalQuestions, 0);
  const totalValid = PAST_EXAMS_CATALOG.reduce((acc, e) => acc + e.validQuestions, 0);
  const totalAnnulled = PAST_EXAMS_CATALOG.reduce((acc, e) => acc + e.annulledNumbers.length, 0);

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full mb-1.5">
            <FileCheck2 className="w-3.5 h-3.5" />
            Provas Oficiais Reais • Banca FAPEC
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Provas Anteriores FAPEC
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Treine com questões reais transcritas dos cadernos oficiais, figuras originais,{' '}
            <strong>gabarito definitivo pós-recursos</strong>, comentários alternativa por
            alternativa e filtro do que cai no <strong>Edital UFMS 2026 (Cargo 503)</strong>.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shrink-0 self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          {totalQ} questões ({totalValid} válidas + {totalAnnulled} anuladas)
        </div>
      </div>

      {/* Legenda de aderência ao edital 2026 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span className="font-bold text-slate-800 inline-flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-blue-600" />
          Legenda de aderência ao Edital UFMS 2026 (Cargo 503):
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <strong>Direta:</strong> cai diretamente no edital
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <strong>Parcial / Atualizada:</strong> norma substituída ou tema correlato
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <strong>Fora do Cargo 503:</strong> ex.: Dourados/MS, normas UFGD ou redes/hardware
        </span>
      </div>

      {/* Cards das Provas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PAST_EXAMS_CATALOG.map((exam) => {
          const sum = summaryMap[exam.id];
          const isExactCargo = exam.id === 'ufms-2022-gps';
          const studyPct =
            exam.validQuestions > 0
              ? Math.min(100, Math.round((sum.studyAnswered / exam.validQuestions) * 100))
              : 0;

          return (
            <div
              key={exam.id}
              className={`bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col justify-between ${
                isExactCargo ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'
              }`}
            >
              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-extrabold text-white"
                      style={{ backgroundColor: exam.badgeColor }}
                    >
                      {exam.institution} • {exam.banca} {exam.year}
                    </span>
                    {isExactCargo && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                        <Award className="w-3 h-3" />
                        Mesmo cargo do Edital 503
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    Cód. {exam.cargoCode}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
                    {exam.cargoName}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {exam.relevanceSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Aplicada em {exam.applicationDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />4 horas • {exam.totalQuestions}q (
                    {exam.validQuestions} válidas)
                  </span>
                </div>

                {/* Progresso no modo estudo */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                    <span>Progresso no Modo Estudo</span>
                    <span className="tabular-nums">
                      {sum.studyAnswered}/{exam.validQuestions} ({studyPct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${studyPct}%`, backgroundColor: exam.badgeColor }}
                    />
                  </div>
                  {sum.simFinished ? (
                    <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Simulado finalizado — clique em &ldquo;Modo Simulado&rdquo; para revisar o
                      boletim
                    </div>
                  ) : sum.simAnswered > 0 ? (
                    <div className="mt-2 text-[11px] font-medium text-blue-700">
                      Simulado em andamento: {sum.simAnswered}/{exam.validQuestions} marcada(s)
                    </div>
                  ) : null}
                </div>

                {/* Seções da prova */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Estrutura do Caderno Oficial
                  </div>
                  {exam.sections.map((sec) => (
                    <div
                      key={`${sec.title}-${sec.range}`}
                      className="flex items-center justify-between gap-2 text-xs py-1 border-b border-slate-100 last:border-0"
                    >
                      <span className="flex items-center gap-2 text-slate-700 min-w-0">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${SECTION_DOT[sec.relevance]}`}
                        />
                        <span className="truncate">{sec.title}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 shrink-0 tabular-nums">
                        {sec.range} ({sec.count}q)
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-[11px] text-slate-400">
                  {exam.answerKeyRef}
                  {exam.annulledNumbers.length > 0 &&
                    ` • Anuladas: Q${exam.annulledNumbers.join(', Q')}`}
                </div>
              </div>

              {/* Ações */}
              <div className="p-4 sm:px-6 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActive({
                      examId: exam.id,
                      mode: 'study',
                      relevance: isExactCargo ? 'all' : 'edital',
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
                >
                  <BookOpen className="w-4 h-4" />
                  {isExactCargo ? 'Estudar Prova (60q)' : 'Estudar (Foco Edital 2026)'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActive({
                      examId: exam.id,
                      mode: 'simulation',
                      relevance: 'all',
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition"
                >
                  <Play className="w-4 h-4" />
                  {sum.simFinished
                    ? 'Ver Boletim Simulado'
                    : sum.simAnswered > 0
                      ? 'Retomar Simulado'
                      : 'Simulado (4h)'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
