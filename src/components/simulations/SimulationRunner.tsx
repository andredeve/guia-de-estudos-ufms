import { useEffect, useMemo, useState } from 'react';
import { AcronymText } from '../common/AcronymText';
import { MarkdownWithAcronyms } from '../common/MarkdownWithAcronyms';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  useFinalizeSimulation,
  useRecordAttempt,
  useSimulationAttempts,
} from '../../hooks/useSimulations';
import {
  DIFFICULTY_LABELS,
  formatDuration,
  SIMULATION_MODE_LABELS,
} from '../../lib/scoring';
import type { Discipline, OptionKey, Question, Simulation } from '../../types/database';

interface SimulationRunnerProps {
  simulation: Simulation;
  allQuestions: Question[];
  disciplines: Discipline[];
  onClose: () => void;
  onSimulationUpdated: (sim: Simulation) => void;
}

export function SimulationRunner({
  simulation,
  allQuestions,
  disciplines,
  onClose,
  onSimulationUpdated,
}: SimulationRunnerProps) {
  const { data: savedAttempts = [] } = useSimulationAttempts(simulation.id);
  const recordAttempt = useRecordAttempt();
  const finalizeSim = useFinalizeSimulation();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [localAnswers, setLocalAnswers] = useState<Record<string, OptionKey>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(simulation.time_spent_seconds || 0);
  const [confirmingFinish, setConfirmingFinish] = useState(false);

  const disciplineMap = useMemo(
    () => new Map(disciplines.map((d) => [d.id, d])),
    [disciplines],
  );

  const orderedQuestions = useMemo(() => {
    const qMap = new Map(allQuestions.map((q) => [q.id, q]));
    return simulation.question_ids
      .map((id) => qMap.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [allQuestions, simulation.question_ids]);

  // Hidrata respostas salvas do banco
  useEffect(() => {
    if (savedAttempts.length === 0) return;
    const ans: Record<string, OptionKey> = {};
    const flg: Record<string, boolean> = {};
    for (const a of savedAttempts) {
      if (a.selected_option) ans[a.question_id] = a.selected_option;
      if (a.flagged_for_review) flg[a.question_id] = true;
    }
    setLocalAnswers((prev) => ({ ...ans, ...prev }));
    setFlagged((prev) => ({ ...flg, ...prev }));
  }, [savedAttempts]);

  const isCompleted = simulation.status === 'completed';

  // Cronômetro
  useEffect(() => {
    if (isCompleted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isCompleted]);

  const remainingSeconds =
    simulation.time_limit_seconds !== null
      ? Math.max(0, simulation.time_limit_seconds - elapsedSeconds)
      : null;

  // Finalização automática se o tempo regressivo zerar
  useEffect(() => {
    if (!isCompleted && remainingSeconds === 0 && !finalizeSim.isPending) {
      void handleFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, isCompleted]);

  const handleSelectOption = async (question: Question, optKey: OptionKey) => {
    if (isCompleted) return;
    setLocalAnswers((prev) => ({ ...prev, [question.id]: optKey }));
    try {
      await recordAttempt.mutateAsync({
        question_id: question.id,
        selected_option: optKey,
        context: simulation.mode === 'error_notebook' ? 'error_review' : 'simulation',
        simulation_id: simulation.id,
        flagged_for_review: Boolean(flagged[question.id]),
      });
    } catch {
      // mantém estado local para retry
    }
  };

  const handleToggleFlag = (questionId: string) => {
    if (isCompleted) return;
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleFinish = async () => {
    if (finalizeSim.isPending) return;
    const updated = await finalizeSim.mutateAsync({
      simulationId: simulation.id,
      timeSpentSeconds: elapsedSeconds,
    });
    setConfirmingFinish(false);
    onSimulationUpdated(updated);
  };

  if (orderedQuestions.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
        <p className="text-sm font-semibold text-slate-700">
          Não foi possível carregar as questões deste simulado.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
        >
          Voltar
        </button>
      </div>
    );
  }

  // ==================== TELA DE RESULTADO + GABARITO COMENTADO ====================
  if (isCompleted) {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para Simulados
          </button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                {SIMULATION_MODE_LABELS[simulation.mode]} • Concluído
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">{simulation.title}</h1>
              <p className="text-xs text-slate-500 mt-1">
                Tempo gasto: {formatDuration(simulation.time_spent_seconds)} •{' '}
                {simulation.correct_count} acertos, {simulation.wrong_count} erros,{' '}
                {simulation.unanswered_count} em branco
              </p>
            </div>

            <div className="flex items-center gap-4 bg-gradient-to-br from-blue-600 to-indigo-700 text-white px-6 py-4 rounded-2xl shadow-sm">
              <Trophy className="w-8 h-8 text-amber-300 shrink-0" />
              <div>
                <div className="text-[11px] uppercase tracking-wider text-blue-100 font-semibold">
                  Pontuação Ponderada
                </div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {Number(simulation.weighted_score).toFixed(1)}{' '}
                  <span className="text-sm font-medium text-blue-200">
                    / {Number(simulation.max_weighted_score).toFixed(1)} pts
                  </span>
                </div>
                <div className="text-xs text-blue-100">
                  Aproveitamento: {Number(simulation.accuracy_percentage).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>

          {/* Breakdown por disciplina */}
          {simulation.discipline_breakdown.length > 0 && (
            <div className="mt-6 overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="text-left px-4 py-2.5">Disciplina</th>
                    <th className="text-center px-3 py-2.5">Peso</th>
                    <th className="text-center px-3 py-2.5">Acertos</th>
                    <th className="text-center px-3 py-2.5">Acurácia</th>
                    <th className="text-right px-4 py-2.5">Pontos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {simulation.discipline_breakdown.map((row) => (
                    <tr key={row.discipline_id}>
                      <td className="px-4 py-2.5 font-semibold text-slate-800">{row.discipline_name}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                            row.weight >= 2
                              ? 'bg-violet-100 text-violet-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          Peso {row.weight}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center tabular-nums">
                        {row.correct_count}/{row.total_questions}
                      </td>
                      <td className="px-3 py-2.5 text-center font-semibold tabular-nums">
                        {Number(row.accuracy_percentage).toFixed(0)}%
                      </td>
                      <td className="px-4 py-2.5 text-right font-bold tabular-nums">
                        {Number(row.earned_points).toFixed(1)} / {Number(row.max_points).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Gabarito Comentado completo */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Gabarito Comentado (Questão a Questão)
          </h2>
          {orderedQuestions.map((q, idx) => {
            const userOpt = localAnswers[q.id] ?? null;
            const correct = userOpt === q.correct_option;
            const disc = disciplineMap.get(q.discipline_id);

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-slate-900 text-white px-2.5 py-0.5 rounded-full">
                      Questão {idx + 1}
                    </span>
                    {disc && (
                      <span className="text-xs font-semibold text-slate-600">
                        {disc.name} (Peso {Number(disc.weight)})
                      </span>
                    )}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      correct
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {correct ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Acertou ({userOpt})
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />{' '}
                        {userOpt ? `Marcou ${userOpt} • Gabarito ${q.correct_option}` : `Em branco • Gabarito ${q.correct_option}`}
                      </>
                    )}
                  </span>
                </div>

                <div className="prose prose-sm max-w-none text-slate-800 font-medium">
                  <MarkdownWithAcronyms discipline={disc?.code}>{q.statement}</MarkdownWithAcronyms>
                </div>

                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const isRight = opt.key === q.correct_option;
                    const isChosen = opt.key === userOpt;
                    return (
                      <div
                        key={opt.key}
                        className={`p-3 rounded-xl border text-xs ${
                          isRight
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                            : isChosen
                              ? 'bg-rose-50 border-rose-300 text-rose-950'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="font-semibold text-sm">
                          ({opt.key}) <AcronymText text={opt.text} discipline={disc?.code} />
                        </div>
                        <div className="mt-1 opacity-90">
                          <AcronymText text={opt.explanation} discipline={disc?.code} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-800">
                  <strong className="text-blue-900">Comentário: </strong>
                  <AcronymText text={q.general_commentary} discipline={disc?.code} />
                  {q.legal_or_normative_ref && (
                    <div className="mt-1 font-semibold text-blue-700">
                      Referência:{' '}
                      <AcronymText text={q.legal_or_normative_ref} discipline={disc?.code} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== TELA DE EXECUÇÃO DO SIMULADO ====================
  const currentQ = orderedQuestions[Math.min(currentIndex, orderedQuestions.length - 1)];
  const currentDisc = disciplineMap.get(currentQ.discipline_id);
  const answeredCount = orderedQuestions.filter((q) => Boolean(localAnswers[q.id])).length;
  const isTimeLow = remainingSeconds !== null && remainingSeconds <= 900;
  const diffMeta = DIFFICULTY_LABELS[currentQ.difficulty];

  return (
    <div className="space-y-5">
      {/* Header fixo da prova */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              title="Pausar e voltar"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="text-sm font-bold text-slate-900">{simulation.title}</div>
              <div className="text-xs text-slate-500">
                Respondidas: <strong>{answeredCount}</strong>/{orderedQuestions.length}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-mono font-bold tabular-nums ${
              isTimeLow
                ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
                : 'bg-slate-100 border-slate-200 text-slate-800'
            }`}
          >
            <Clock className="w-4 h-4" />
            {remainingSeconds !== null
              ? formatDuration(remainingSeconds)
              : formatDuration(elapsedSeconds)}
          </div>

          <button
            type="button"
            onClick={() => setConfirmingFinish(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
          >
            <Send className="w-4 h-4" />
            Entregar Prova
          </button>
        </div>
      </div>

      {/* Modal simples de confirmação de entrega */}
      {confirmingFinish && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-sm text-amber-950">
            <strong>Finalizar simulado agora?</strong> Você respondeu{' '}
            <strong>
              {answeredCount} de {orderedQuestions.length}
            </strong>{' '}
            questões. Questões erradas irão automaticamente para o Caderno de Erros.
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmingFinish(false)}
              className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-semibold text-amber-900"
            >
              Continuar respondendo
            </button>
            <button
              type="button"
              disabled={finalizeSim.isPending}
              onClick={() => void handleFinish()}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
            >
              {finalizeSim.isPending ? 'Calculando nota...' : 'Confirmar Entrega'}
            </button>
          </div>
        </div>
      )}

      {/* Grid: Questão + Mapa lateral */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                Questão {currentIndex + 1} / {orderedQuestions.length}
              </span>
              {currentDisc && (
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    currentDisc.is_high_weight
                      ? 'bg-violet-100 text-violet-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {currentDisc.name} • Peso {Number(currentDisc.weight)}
                </span>
              )}
              <span className={`px-2 py-0.5 rounded-full text-xs border ${diffMeta.className}`}>
                {diffMeta.label}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleToggleFlag(currentQ.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                flagged[currentQ.id]
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {flagged[currentQ.id] ? 'Marcada p/ revisão' : 'Marcar revisão'}
            </button>
          </div>

          <div className="prose prose-sm max-w-none text-slate-900 font-medium leading-relaxed">
            <MarkdownWithAcronyms discipline={currentDisc?.code}>
              {currentQ.statement}
            </MarkdownWithAcronyms>
          </div>

          <div className="mt-5 space-y-2.5">
            {currentQ.options.map((opt) => {
              const selected = localAnswers[currentQ.id] === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => void handleSelectOption(currentQ, opt.key)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition ${
                    selected
                      ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      selected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-sm text-slate-800 leading-relaxed">
                    <AcronymText text={opt.text} discipline={currentDisc?.code} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>
            <button
              type="button"
              disabled={currentIndex >= orderedQuestions.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(orderedQuestions.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white disabled:opacity-40"
            >
              Próxima
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cartão-resposta / Navegação */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Cartão de Respostas
          </h3>
          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
            {orderedQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAns = Boolean(localAnswers[q.id]);
              const isFlag = Boolean(flagged[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative h-10 rounded-lg text-xs font-bold border transition ${
                    isCurrent
                      ? 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300'
                      : isAns
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {idx + 1}
                  {isFlag && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1 right-1" />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-emerald-200 border border-emerald-400" /> Respondida
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Revisão
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-300" /> Em branco
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
