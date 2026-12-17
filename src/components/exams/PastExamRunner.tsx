import { useEffect, useMemo, useState } from 'react';
import { AcronymText } from '../common/AcronymText';
import { MarkdownWithAcronyms } from '../common/MarkdownWithAcronyms';
import {
  AlertTriangle,
  ArrowLeft,
  Ban,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  FileText,
  Flag,
  RotateCcw,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  usePastExamData,
  usePastExamRunState,
  type PastExamRunMode,
} from '../../hooks/usePastExams';
import { useRecordAttempt } from '../../hooks/useSimulations';
import { useAllQuestions } from '../../hooks/useStudyData';
import { getPastExamQuestionUuid } from '../../lib/pastExamUuids';
import { formatDuration } from '../../lib/scoring';
import type { OptionKey } from '../../types/database';
import type { PastExamId, PastExamQuestion, PastExamRelevance } from '../../types/pastExams';

export type RelevanceFilter = 'all' | 'edital' | 'direct';

interface PastExamRunnerProps {
  examId: PastExamId;
  mode: PastExamRunMode;
  initialRelevanceFilter: RelevanceFilter;
  onBack: () => void;
  onSwitchMode: (mode: PastExamRunMode) => void;
}

const RELEVANCE_BADGE: Record<
  PastExamRelevance,
  { label: string; className: string }
> = {
  direct: {
    label: 'Cai no Edital 2026',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  partial: {
    label: 'Parcial / Atualizada',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  outside: {
    label: 'Fora do Cargo 503',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
  },
};

export function PastExamRunner({
  examId,
  mode,
  initialRelevanceFilter,
  onBack,
  onSwitchMode,
}: PastExamRunnerProps) {
  const { data: exam, isLoading, isError } = usePastExamData(examId);
  const {
    state,
    selectOption,
    submitQuestion,
    toggleFlag,
    setElapsedSeconds,
    finishSimulation,
    resetRun,
  } = usePastExamRunState(examId, mode);

  // Sincroniza tentativas com o Supabase caso o SQL de provas FAPEC já tenha sido aplicado
  const { data: dbQuestions = [] } = useAllQuestions();
  const dbQuestionIdSet = useMemo(() => new Set(dbQuestions.map((q) => q.id)), [dbQuestions]);
  const recordAttempt = useRecordAttempt();

  const [relevanceFilter, setRelevanceFilter] = useState<RelevanceFilter>(
    mode === 'simulation' ? 'all' : initialRelevanceFilter,
  );
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [passageOpen, setPassageOpen] = useState(true);
  const [liveElapsed, setLiveElapsed] = useState(state.elapsedSeconds);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [syncedMap, setSyncedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLiveElapsed(state.elapsedSeconds);
  }, [examId, mode, state.finished]);

  useEffect(() => {
    setCurrentIdx(0);
    setConfirmFinish(false);
    setConfirmReset(false);
    if (mode === 'simulation') {
      setRelevanceFilter('all');
      setSectionFilter('all');
    }
  }, [examId, mode]);

  // Cronômetro no modo simulado (salva a cada 10s no localStorage)
  useEffect(() => {
    if (mode !== 'simulation' || state.finished || !exam) return;
    const timer = window.setInterval(() => {
      setLiveElapsed((prev) => {
        const next = prev + 1;
        if (next % 10 === 0) setElapsedSeconds(next);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, state.finished, exam, setElapsedSeconds]);

  const sectionsList = useMemo(() => {
    if (!exam) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const q of exam.questions) {
      if (!seen.has(q.sectionTitle)) {
        seen.add(q.sectionTitle);
        list.push(q.sectionTitle);
      }
    }
    return list;
  }, [exam]);

  const passageMap = useMemo(() => {
    const map = new Map<string, NonNullable<typeof exam>['passages'][number]>();
    for (const p of exam?.passages ?? []) {
      map.set(p.id, p);
    }
    return map;
  }, [exam]);

  const filteredQuestions = useMemo(() => {
    if (!exam) return [];
    return exam.questions.filter((q) => {
      if (mode === 'study') {
        if (relevanceFilter === 'direct' && q.editalRelevance !== 'direct') return false;
        if (relevanceFilter === 'edital' && q.editalRelevance === 'outside') return false;
        if (sectionFilter !== 'all' && q.sectionTitle !== sectionFilter) return false;
      }
      return true;
    });
  }, [exam, mode, relevanceFilter, sectionFilter]);

  useEffect(() => {
    if (currentIdx >= filteredQuestions.length && filteredQuestions.length > 0) {
      setCurrentIdx(0);
    }
  }, [filteredQuestions.length, currentIdx]);

  const currentQuestion: PastExamQuestion | undefined =
    filteredQuestions[Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1))];

  const currentPassage = currentQuestion?.passageId
    ? passageMap.get(currentQuestion.passageId)
    : undefined;

  // Placar geral da prova (considerando todas as questões no simulado ou filtradas no estudo)
  const scoreSummary = useMemo(() => {
    const pool = exam ? (mode === 'simulation' ? exam.questions : filteredQuestions) : [];
    let validTotal = 0;
    let annulledTotal = 0;
    let answeredValid = 0;
    let correctValid = 0;
    let wrongValid = 0;
    let weightedEarned = 0;
    let weightedMax = 0;

    const bySection = new Map<
      string,
      { title: string; valid: number; annulled: number; correct: number; wrong: number; blank: number }
    >();

    for (const q of pool) {
      let sec = bySection.get(q.sectionTitle);
      if (!sec) {
        sec = { title: q.sectionTitle, valid: 0, annulled: 0, correct: 0, wrong: 0, blank: 0 };
        bySection.set(q.sectionTitle, sec);
      }

      if (q.isAnnulled || !q.correctOption) {
        annulledTotal += 1;
        sec.annulled += 1;
        weightedMax += q.weight;
        weightedEarned += q.weight; // Em concursos FAPEC, questão anulada conta ponto para todos
        continue;
      }

      validTotal += 1;
      sec.valid += 1;
      weightedMax += q.weight;

      const ans = state.answers[q.id];
      const revealed = mode === 'simulation' ? state.finished : Boolean(state.submitted[q.id]);
      if (revealed && ans) {
        answeredValid += 1;
        if (ans === q.correctOption) {
          correctValid += 1;
          sec.correct += 1;
          weightedEarned += q.weight;
        } else {
          wrongValid += 1;
          sec.wrong += 1;
        }
      } else if (revealed) {
        sec.blank += 1;
      }
    }

    const accuracyPct =
      mode === 'simulation'
        ? validTotal > 0
          ? Math.round((correctValid / validTotal) * 100)
          : 0
        : answeredValid > 0
          ? Math.round((correctValid / answeredValid) * 100)
          : 0;

    return {
      total: pool.length,
      validTotal,
      annulledTotal,
      answeredValid,
      correctValid,
      wrongValid,
      markedCount: pool.filter((q) => !q.isAnnulled && Boolean(state.answers[q.id])).length,
      accuracyPct,
      weightedEarned,
      weightedMax,
      bySection: [...bySection.values()],
    };
  }, [exam, filteredQuestions, mode, state.answers, state.submitted, state.finished]);

  const syncQuestionToSupabase = async (q: PastExamQuestion, chosen: OptionKey) => {
    if (q.isAnnulled || !q.correctOption) return;
    const uuid = getPastExamQuestionUuid(examId, q.number);
    if (!dbQuestionIdSet.has(uuid)) return;
    try {
      await recordAttempt.mutateAsync({
        question_id: uuid,
        selected_option: chosen,
        context: mode === 'simulation' ? 'simulation' : 'fixation',
      });
      setSyncedMap((prev) => ({ ...prev, [q.id]: true }));
    } catch {
      // Estado local permanece íntegro
    }
  };

  const handleConfirmStudyAnswer = async () => {
    if (!currentQuestion) return;
    const chosen = state.answers[currentQuestion.id];
    if (!chosen || state.submitted[currentQuestion.id]) return;
    submitQuestion(currentQuestion.id);
    await syncQuestionToSupabase(currentQuestion, chosen);
  };

  const handleFinishSimulation = async () => {
    if (!exam) return;
    finishSimulation(liveElapsed);
    setConfirmFinish(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Sincroniza opcionalmente com Supabase as questões respondidas que existam no banco
    for (const q of exam.questions) {
      const chosen = state.answers[q.id];
      if (chosen && !q.isAnnulled) {
        void syncQuestionToSupabase(q, chosen);
      }
    }
  };

  // Auto-entrega se o cronômetro de 4h zerar
  const remainingSeconds =
    exam && mode === 'simulation'
      ? Math.max(0, exam.meta.durationSeconds - liveElapsed)
      : null;

  useEffect(() => {
    if (mode === 'simulation' && !state.finished && remainingSeconds === 0 && exam) {
      void handleFinishSimulation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, mode, state.finished, exam]);

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-24 bg-slate-200 rounded-2xl" />
        <div className="h-72 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  if (isError || !exam) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
        <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
        <h3 className="text-sm font-bold text-rose-900 mt-2">
          Não foi possível carregar os dados desta prova.
        </h3>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
        >
          Voltar
        </button>
      </div>
    );
  }

  const isRevealed = (q: PastExamQuestion) =>
    q.isAnnulled || (mode === 'simulation' ? state.finished : Boolean(state.submitted[q.id]));

  return (
    <div className="space-y-5">
      {/* Barra superior */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Provas FAPEC
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-200/80 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => onSwitchMode('study')}
              className={`px-3 py-1.5 rounded-lg transition ${
                mode === 'study' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Modo Estudo
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('simulation')}
              className={`px-3 py-1.5 rounded-lg transition ${
                mode === 'simulation' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Modo Simulado (4h)
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:border-rose-300 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1 text-xs">
              <span className="font-semibold text-rose-800">Zerar respostas?</span>
              <button
                type="button"
                onClick={() => {
                  resetRun();
                  setLiveElapsed(0);
                  setCurrentIdx(0);
                  setConfirmReset(false);
                }}
                className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold"
              >
                Sim
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-semibold"
              >
                Não
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cabeçalho da prova + Cronômetro / Placar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: exam.meta.badgeColor }}
              >
                {exam.meta.banca} {exam.meta.year} • {exam.meta.institution}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                Cargo {exam.meta.cargoCode} • {exam.meta.applicationDate}
              </span>
              {exam.meta.annulledNumbers.length > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                  {exam.meta.annulledNumbers.length} anulada(s): Q
                  {exam.meta.annulledNumbers.join(', Q')}
                </span>
              )}
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-2">
              {exam.meta.title}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">{exam.meta.answerKeyRef}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {mode === 'simulation' && remainingSeconds !== null && (
              <div
                className={`px-3.5 py-2 rounded-xl border text-center ${
                  state.finished
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : remainingSeconds < 1800
                      ? 'bg-rose-50 border-rose-200 text-rose-800'
                      : 'bg-slate-900 border-slate-900 text-white'
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80 flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" />
                  {state.finished ? 'Tempo gasto' : 'Restante'}
                </div>
                <div className="text-base font-extrabold tabular-nums">
                  {formatDuration(state.finished ? state.elapsedSeconds : remainingSeconds)}
                </div>
              </div>
            )}

            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {mode === 'simulation' && !state.finished ? 'Marcadas' : 'Acertos'}
              </div>
              <div className="text-base font-extrabold text-slate-900 tabular-nums">
                {mode === 'simulation' && !state.finished
                  ? `${scoreSummary.markedCount}/${scoreSummary.validTotal}`
                  : `${scoreSummary.correctValid}/${
                      mode === 'simulation' ? scoreSummary.validTotal : scoreSummary.answeredValid
                    } (${scoreSummary.accuracyPct}%)`}
              </div>
            </div>

            {mode === 'simulation' && !state.finished && (
              <button
                type="button"
                onClick={() => setConfirmFinish(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
              >
                <Send className="w-4 h-4" />
                Entregar Prova
              </button>
            )}
          </div>
        </div>

        {/* Confirmação de entrega do simulado */}
        {confirmFinish && mode === 'simulation' && !state.finished && (
          <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="text-xs text-amber-950">
              <strong>Confirmar entrega da prova?</strong> Você marcou{' '}
              <strong>
                {scoreSummary.markedCount} de {scoreSummary.validTotal}
              </strong>{' '}
              questões válidas ({scoreSummary.validTotal - scoreSummary.markedCount} em branco). O
              gabarito definitivo comentado será liberado para todas as questões.
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmFinish(false)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700"
              >
                Continuar revisando
              </button>
              <button
                type="button"
                onClick={() => void handleFinishSimulation()}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Finalizar e corrigir
              </button>
            </div>
          </div>
        )}

        {/* Filtros rápidos no Modo Estudo */}
        {mode === 'study' && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Todas (${exam.questions.length})` },
                  {
                    id: 'edital',
                    label: `Edital 2026: Diretas + Parciais (${
                      exam.questions.filter((q) => q.editalRelevance !== 'outside').length
                    })`,
                  },
                  {
                    id: 'direct',
                    label: `Só Diretas 2026 (${
                      exam.questions.filter((q) => q.editalRelevance === 'direct').length
                    })`,
                  },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setRelevanceFilter(f.id);
                    setCurrentIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    relevanceFilter === f.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <select
              value={sectionFilter}
              onChange={(e) => {
                setSectionFilter(e.target.value);
                setCurrentIdx(0);
              }}
              className="text-xs font-semibold border border-slate-300 rounded-xl px-3 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todas as seções da prova</option>
              {sectionsList.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Boletim Final (Modo Simulado entregue) */}
      {mode === 'simulation' && state.finished && (
        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 border border-emerald-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-3">
              <Trophy className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Resultado Oficial — Gabarito Definitivo FAPEC
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Acertos válidos: <strong>{scoreSummary.correctValid}/{scoreSummary.validTotal}</strong>{' '}
                  ({scoreSummary.accuracyPct}%) • Erros: <strong>{scoreSummary.wrongValid}</strong>{' '}
                  • Em branco:{' '}
                  <strong>{scoreSummary.validTotal - scoreSummary.answeredValid}</strong> •
                  Anuladas (ponto atribuído): <strong>{scoreSummary.annulledTotal}</strong>
                </p>
              </div>
            </div>
            <div className="bg-white border border-emerald-200 rounded-xl px-4 py-2.5 text-center shrink-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Nota Ponderada (Pesos UFMS 2026)
              </div>
              <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                {scoreSummary.weightedEarned}/{scoreSummary.weightedMax} pts
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs bg-white rounded-xl border border-slate-200 overflow-hidden">
              <thead className="bg-slate-100 text-slate-600 uppercase text-[10px]">
                <tr>
                  <th className="text-left px-3 py-2">Seção</th>
                  <th className="text-center px-2 py-2">Válidas</th>
                  <th className="text-center px-2 py-2">Acertos</th>
                  <th className="text-center px-2 py-2">Erros</th>
                  <th className="text-center px-2 py-2">Anuladas</th>
                  <th className="text-right px-3 py-2">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scoreSummary.bySection.map((s) => {
                  const pct = s.valid > 0 ? Math.round((s.correct / s.valid) * 100) : 0;
                  return (
                    <tr key={s.title}>
                      <td className="px-3 py-2 font-semibold text-slate-800">{s.title}</td>
                      <td className="text-center px-2 py-2 tabular-nums">{s.valid}</td>
                      <td className="text-center px-2 py-2 font-bold text-emerald-700 tabular-nums">
                        {s.correct}
                      </td>
                      <td className="text-center px-2 py-2 font-bold text-rose-600 tabular-nums">
                        {s.wrong}
                      </td>
                      <td className="text-center px-2 py-2 text-amber-700 tabular-nums">
                        {s.annulled}
                      </td>
                      <td className="text-right px-3 py-2 font-bold text-slate-800 tabular-nums">
                        {pct}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500">
            Clique em qualquer número no mapa abaixo para revisar o gabarito comentado alternativa
            por alternativa.
          </p>
        </div>
      )}

      {/* Layout principal: Questão + Mapa lateral */}
      {filteredQuestions.length === 0 || !currentQuestion ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
          Nenhuma questão corresponde aos filtros selecionados.
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Coluna da Questão */}
          <div className="xl:col-span-8 space-y-4 min-w-0">
            {/* Texto-Base Compartilhado */}
            {currentPassage && (
              <div className="bg-blue-50/60 border border-blue-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setPassageOpen((v) => !v)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left hover:bg-blue-50 transition"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-blue-700 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-blue-800">
                        Texto-base • Questões{' '}
                        {currentPassage.questionNumbers.map((n) => String(n).padStart(2, '0')).join(', ')}
                      </div>
                      <div className="text-sm font-bold text-slate-900 truncate">
                        <AcronymText
                          text={currentPassage.title}
                          discipline={currentQuestion.mappedDiscipline}
                        />
                      </div>
                    </div>
                  </div>
                  {passageOpen ? (
                    <ChevronUp className="w-4 h-4 text-blue-700 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-blue-700 shrink-0" />
                  )}
                </button>

                {passageOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-blue-200/70 bg-white/90">
                    {currentPassage.subtitle && (
                      <p className="text-xs font-medium text-slate-500 italic mb-2">
                        <AcronymText
                          text={currentPassage.subtitle}
                          discipline={currentQuestion.mappedDiscipline}
                        />
                      </p>
                    )}
                    <div className="prose prose-sm max-w-none text-slate-800 leading-relaxed prose-strong:underline prose-strong:decoration-blue-500 prose-strong:decoration-2 prose-strong:underline-offset-2">
                      <MarkdownWithAcronyms discipline={currentQuestion.mappedDiscipline}>
                        {currentPassage.contentMarkdown}
                      </MarkdownWithAcronyms>
                    </div>
                    {currentPassage.sourceCitation && (
                      <p className="text-[11px] text-slate-500 mt-3 pt-2 border-t border-slate-100">
                        {currentPassage.sourceCitation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Card da Questão */}
            {(() => {
              const q = currentQuestion;
              const selected = state.answers[q.id] ?? null;
              const revealed = isRevealed(q);
              const isCorrect = !q.isAnnulled && selected !== null && selected === q.correctOption;
              const relMeta = RELEVANCE_BADGE[q.editalRelevance];

              return (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                  {/* Metadados da questão */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold tabular-nums">
                        Q{String(q.number).padStart(2, '0')}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        {q.sectionTitle}
                      </span>
                      {q.mappedDiscipline && (
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold">
                          {q.mappedDiscipline} • Peso {q.weight}
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${relMeta.className}`}
                      >
                        {relMeta.label}
                      </span>
                      {q.isAnnulled && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold">
                          <Ban className="w-3 h-3" />
                          ANULADA
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFlag(q.id)}
                      title="Marcar para revisar depois"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold transition ${
                        state.flagged[q.id]
                          ? 'bg-amber-50 border-amber-300 text-amber-800'
                          : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      {state.flagged[q.id] ? 'Revisar' : 'Marcar'}
                    </button>
                  </div>

                  {/* Aviso de aderência parcial / fora do edital */}
                  {q.editalRelevanceNote && (
                    <div
                      className={`mt-3 px-3.5 py-2 rounded-xl border text-xs ${
                        q.editalRelevance === 'outside'
                          ? 'bg-slate-50 border-slate-200 text-slate-600'
                          : 'bg-amber-50/80 border-amber-200 text-amber-900'
                      }`}
                    >
                      <strong>Nota Edital UFMS 2026 (Cargo 503):</strong>{' '}
                      <AcronymText text={q.editalRelevanceNote} discipline={q.mappedDiscipline} />
                    </div>
                  )}

                  {/* Aviso de anulação oficial */}
                  {q.isAnnulled && (
                    <div className="mt-3 p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Questão anulada oficialmente pela banca FAPEC.</strong>{' '}
                        {q.annulmentNote ??
                          'Mantida aqui para fins de estudo e compreensão dos recursos/critérios da banca (ponto atribuído a todos no modo simulado).'}
                      </div>
                    </div>
                  )}

                  {/* Enunciado */}
                  <div className="mt-4 prose prose-sm max-w-none text-slate-800 font-medium leading-relaxed prose-strong:text-slate-900 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-slate-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                    <MarkdownWithAcronyms discipline={q.mappedDiscipline}>
                      {q.statement}
                    </MarkdownWithAcronyms>
                  </div>

                  {/* Figura oficial recortada do PDF */}
                  {q.imageUrl && (
                    <figure className="mt-4 bg-white border border-slate-200 rounded-xl p-3 text-center">
                      <img
                        src={q.imageUrl}
                        alt={q.imageCaption ?? `Figura da questão ${q.number}`}
                        className="max-w-full sm:max-w-md mx-auto rounded-lg"
                        loading="lazy"
                      />
                      {q.imageCaption && (
                        <figcaption className="text-[11px] text-slate-500 mt-2">
                          {q.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {/* Alternativas A–E */}
                  <div className="mt-5 space-y-2.5">
                    {q.options.map((opt) => {
                      const isSelected = selected === opt.key;
                      const isRight = !q.isAnnulled && opt.key === q.correctOption;

                      let cardStyle = 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30';
                      if (revealed) {
                        if (q.isAnnulled) {
                          cardStyle = 'border-amber-200 bg-amber-50/30';
                        } else if (isRight) {
                          cardStyle = 'border-emerald-500 bg-emerald-50/70';
                        } else if (isSelected && !isRight) {
                          cardStyle = 'border-rose-400 bg-rose-50/70';
                        } else {
                          cardStyle = 'border-slate-200 bg-slate-50/60 opacity-90';
                        }
                      } else if (isSelected) {
                        cardStyle = 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600';
                      }

                      const locked = revealed || q.isAnnulled;

                      return (
                        <div
                          key={opt.key}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            if (!locked) selectOption(q.id, opt.key);
                          }}
                          onKeyDown={(e) => {
                            if ((e.key === 'Enter' || e.key === ' ') && !locked) {
                              e.preventDefault();
                              selectOption(q.id, opt.key);
                            }
                          }}
                          className={`p-3.5 rounded-xl border transition ${
                            locked ? 'cursor-default' : 'cursor-pointer'
                          } ${cardStyle}`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                                revealed && isRight
                                  ? 'bg-emerald-600 text-white'
                                  : revealed && isSelected && !isRight && !q.isAnnulled
                                    ? 'bg-rose-600 text-white'
                                    : isSelected
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {opt.key}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm text-slate-800 leading-relaxed prose prose-sm max-w-none prose-p:my-0">
                                <MarkdownWithAcronyms discipline={q.mappedDiscipline}>
                                  {opt.text}
                                </MarkdownWithAcronyms>
                              </div>
                              {revealed && opt.explanation && (
                                <div
                                  className={`mt-2 text-xs leading-relaxed pt-2 border-t ${
                                    isRight
                                      ? 'border-emerald-200 text-emerald-900'
                                      : 'border-slate-200 text-slate-600'
                                  }`}
                                >
                                  <strong
                                    className={
                                      q.isAnnulled
                                        ? 'text-amber-800'
                                        : isRight
                                          ? 'text-emerald-700'
                                          : 'text-rose-700'
                                    }
                                  >
                                    {q.isAnnulled
                                      ? 'Análise: '
                                      : isRight
                                        ? 'Justificativa (Correta): '
                                        : 'Por que está incorreta: '}
                                  </strong>
                                  <AcronymText
                                    text={opt.explanation}
                                    discipline={q.mappedDiscipline}
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Botão confirmar no Modo Estudo */}
                  {mode === 'study' && !revealed && !q.isAnnulled && (
                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        disabled={!selected}
                        onClick={() => void handleConfirmStudyAnswer()}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold transition shadow-sm"
                      >
                        Responder e Ver Gabarito Oficial
                      </button>
                    </div>
                  )}

                  {/* Feedback e Comentário Estratégico */}
                  {revealed && (
                    <div className="mt-5 space-y-3">
                      {!q.isAnnulled && (
                        <div
                          className={`p-4 rounded-xl border flex items-start gap-3 ${
                            selected === null
                              ? 'bg-slate-50 border-slate-200 text-slate-800'
                              : isCorrect
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                : 'bg-rose-50 border-rose-200 text-rose-900'
                          }`}
                        >
                          {selected === null ? (
                            <BookOpen className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                          ) : isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <div className="text-sm">
                            <div className="font-bold">
                              {selected === null
                                ? `Em branco — Gabarito definitivo oficial: ${q.correctOption}.`
                                : isCorrect
                                  ? `Correto! Gabarito definitivo oficial: ${q.correctOption}.`
                                  : `Você marcou ${selected}, mas o gabarito definitivo oficial é ${q.correctOption}.`}
                            </div>
                            {!isCorrect && selected !== null && syncedMap[q.id] && (
                              <div className="text-xs mt-1 text-rose-800">
                                Registrada automaticamente no seu{' '}
                                <strong>Caderno de Erros</strong> do Supabase.
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-sm text-slate-800">
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1">
                          Comentário Estratégico (Padrão FAPEC)
                        </div>
                        <p className="leading-relaxed">
                          <AcronymText text={q.commentary} discipline={q.mappedDiscipline} />
                        </p>
                        {q.legalOrNormativeRef && (
                          <p className="text-xs text-blue-700 font-semibold mt-2">
                            Referência:{' '}
                            <AcronymText
                              text={q.legalOrNormativeRef}
                              discipline={q.mappedDiscipline}
                            />
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {q.relatedChecklistIds.map((cid) => (
                            <span
                              key={cid}
                              className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[11px] font-bold"
                            >
                              Edital: {cid}
                            </span>
                          ))}
                          {q.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-white border border-blue-200 text-[11px] font-medium text-blue-800"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navegação Anterior / Próxima */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Anterior
                    </button>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {currentIdx + 1} / {filteredQuestions.length}
                    </span>
                    <button
                      type="button"
                      disabled={currentIdx >= filteredQuestions.length - 1}
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(filteredQuestions.length - 1, i + 1))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white disabled:opacity-40"
                    >
                      Próxima
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Mapa de Questões (Cartão-Resposta) */}
          <aside className="xl:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm xl:sticky xl:top-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Cartão de Questões ({filteredQuestions.length})
              </h2>
              <span className="text-[11px] font-semibold text-slate-400">
                Clique para navegar
              </span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-10 xl:grid-cols-6 gap-1.5">
              {filteredQuestions.map((q, idx) => {
                const isCurr = idx === currentIdx;
                const ans = state.answers[q.id];
                const rev = isRevealed(q);
                const flg = Boolean(state.flagged[q.id]);

                let cls = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400';
                if (q.isAnnulled) {
                  cls = 'bg-amber-100 border-amber-300 text-amber-900';
                } else if (rev) {
                  if (!ans) {
                    cls = 'bg-slate-200 border-slate-300 text-slate-600';
                  } else if (ans === q.correctOption) {
                    cls = 'bg-emerald-600 border-emerald-600 text-white';
                  } else {
                    cls = 'bg-rose-600 border-rose-600 text-white';
                  }
                } else if (ans) {
                  cls = 'bg-blue-600 border-blue-600 text-white';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    title={`Questão ${q.number}${q.isAnnulled ? ' (Anulada)' : ''}${flg ? ' • Marcada' : ''}`}
                    className={`relative h-8 rounded-lg border text-xs font-bold tabular-nums transition ${cls} ${
                      isCurr ? 'ring-2 ring-offset-1 ring-slate-900' : ''
                    }`}
                  >
                    {q.number}
                    {flg && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 border border-white absolute -top-0.5 -right-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-1.5 text-[11px] text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> Acerto
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-600 inline-block" /> Erro
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-blue-600 inline-block" /> Marcada
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-200 border border-amber-400 inline-block" />{' '}
                Anulada (*)
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
