import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Flame,
  History,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useAllQuestions, useDisciplines } from '../../hooks/useStudyData';
import {
  useCreateSimulation,
  useErrorNotebook,
  useSimulationsList,
} from '../../hooks/useSimulations';
import {
  formatDateTimeBR,
  formatDuration,
  shuffleArray,
  SIMULATION_MODE_LABELS,
  UFMS_EXAM_DURATION_SECONDS,
} from '../../lib/scoring';
import type { Simulation, SimulationMode } from '../../types/database';
import { SimulationRunner } from './SimulationRunner';

export function SimulationHub() {
  const { data: disciplines = [] } = useDisciplines();
  const { data: allQuestions = [] } = useAllQuestions();
  const { data: simulations = [] } = useSimulationsList();
  const { data: errorNotebook = [] } = useErrorNotebook();
  const createSim = useCreateSimulation();

  const [activeSimulation, setActiveSimulation] = useState<Simulation | null>(null);
  const [customDiscIds, setCustomDiscIds] = useState<string[]>([]);
  const [customCount, setCustomCount] = useState(10);
  const [customTimed, setCustomTimed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const disciplineMap = useMemo(
    () => new Map(disciplines.map((d) => [d.id, d])),
    [disciplines],
  );

  const activeErrors = useMemo(
    () => errorNotebook.filter((e) => e.status === 'active'),
    [errorNotebook],
  );

  const launchSimulation = async (mode: SimulationMode) => {
    setErrorMsg(null);
    let selectedIds: string[] = [];
    let title = '';
    let timeLimitSeconds: number | null = null;

    if (mode === 'ufms_real') {
      // Seleciona respeitando a proporção oficial (20 ESP, 10 LEG, 10 RLM, 15 POR, 5 ING)
      for (const d of disciplines) {
        const pool = shuffleArray(allQuestions.filter((q) => q.discipline_id === d.id));
        selectedIds.push(...pool.slice(0, d.question_count).map((q) => q.id));
      }
      title =
        selectedIds.length === 60
          ? 'Prova Real UFMS 2026 — Cargo 503 (60q / 100 pts)'
          : `Prova Real UFMS (Banco atual: ${selectedIds.length} questões ponderadas)`;
      timeLimitSeconds = UFMS_EXAM_DURATION_SECONDS;
    } else if (mode === 'high_weight') {
      const highDiscIds = new Set(disciplines.filter((d) => d.is_high_weight).map((d) => d.id));
      const pool = shuffleArray(allQuestions.filter((q) => highDiscIds.has(q.discipline_id)));
      selectedIds = pool.slice(0, 40).map((q) => q.id);
      title = `Treino Foco Peso 2 (${selectedIds.length} questões)`;
      timeLimitSeconds = selectedIds.length * 180; // 3 min/questão
    } else if (mode === 'error_notebook') {
      selectedIds = activeErrors.map((e) => e.question_id);
      title = `Revisão do Caderno de Erros (${selectedIds.length} questões)`;
      timeLimitSeconds = null;
    } else if (mode === 'custom') {
      const targetDiscs =
        customDiscIds.length > 0 ? new Set(customDiscIds) : new Set(disciplines.map((d) => d.id));
      const pool = shuffleArray(allQuestions.filter((q) => targetDiscs.has(q.discipline_id)));
      selectedIds = pool.slice(0, customCount).map((q) => q.id);
      title = `Simulado Personalizado (${selectedIds.length} questões)`;
      timeLimitSeconds = customTimed ? selectedIds.length * 180 : null;
    }

    if (selectedIds.length === 0) {
      setErrorMsg('Não há questões disponíveis para o filtro selecionado.');
      return;
    }

    const qMap = new Map(allQuestions.map((q) => [q.id, q]));
    const maxWeighted = selectedIds.reduce((acc, qId) => {
      const q = qMap.get(qId);
      const disc = q ? disciplineMap.get(q.discipline_id) : undefined;
      return acc + Number(disc?.weight ?? 1);
    }, 0);

    try {
      const created = await createSim.mutateAsync({
        title,
        mode,
        question_ids: selectedIds,
        time_limit_seconds: timeLimitSeconds,
        max_weighted_score: maxWeighted,
        config: { customDiscIds, customCount },
      });
      setActiveSimulation(created);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erro ao criar simulado.');
    }
  };

  if (activeSimulation) {
    return (
      <SimulationRunner
        simulation={activeSimulation}
        allQuestions={allQuestions}
        disciplines={disciplines}
        onClose={() => setActiveSimulation(null)}
        onSimulationUpdated={(updated) => setActiveSimulation(updated)}
      />
    );
  }

  const highWeightQuestionsCount = allQuestions.filter((q) => {
    const d = disciplineMap.get(q.discipline_id);
    return d?.is_high_weight;
  }).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Gerador de Simulados — TAE UFMS 2026
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Pratique com pontuação ponderada oficial, cronômetro regressivo e gabarito comentado.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
          {errorMsg}
        </div>
      )}

      {/* Cards de Modos Rápidos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Modo Prova Real */}
        <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-md">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold mb-3">
              <Award className="w-3.5 h-3.5" />
              Modo Oficial do Edital
            </div>
            <h2 className="text-lg font-extrabold">Prova Real UFMS</h2>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Respeita exatamente os pesos (Peso 1 e Peso 2) e a distribuição 20 ESP / 10 LEG / 10 RLM / 15 POR / 5 ING com cronômetro regressivo de 4 horas.
            </p>
            <div className="mt-4 text-xs text-blue-200 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Disponível no banco atual: <strong>{Math.min(60, allQuestions.length)} questões</strong>
            </div>
          </div>

          <button
            type="button"
            disabled={createSim.isPending || allQuestions.length === 0}
            onClick={() => void launchSimulation('ufms_real')}
            className="mt-6 w-full py-2.5 px-4 rounded-xl bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white text-sm font-bold flex items-center justify-center gap-2 transition"
          >
            <Play className="w-4 h-4" />
            Iniciar Prova Real
          </button>
        </div>

        {/* Modo Foco Peso 2 */}
        <div className="bg-white border-2 border-violet-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold mb-3">
              <Flame className="w-3.5 h-3.5" />
              80% da Nota Final
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">Foco nos Pesos Maiores</h2>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Treino direcionado apenas às 3 disciplinas de <strong>Peso 2</strong>: Conhecimentos Específicos (40 pts), Legislação (20 pts) e Raciocínio Lógico (20 pts).
            </p>
            <div className="mt-4 text-xs text-violet-700 font-semibold">
              {highWeightQuestionsCount} questão(ões) de Peso 2 disponíveis
            </div>
          </div>

          <button
            type="button"
            disabled={createSim.isPending || highWeightQuestionsCount === 0}
            onClick={() => void launchSimulation('high_weight')}
            className="mt-6 w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-sm font-bold flex items-center justify-center gap-2 transition"
          >
            <Play className="w-4 h-4" />
            Treinar Peso 2
          </button>
        </div>

        {/* Modo Caderno de Erros */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold mb-3">
              <RotateCcw className="w-3.5 h-3.5" />
              Repetição Espaçada
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">Simulado Caderno de Erros</h2>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Reagrupa automaticamente todas as questões que você errou anteriormente para eliminar lacunas de forma cirúrgica.
            </p>
            <div className="mt-4 text-xs font-semibold text-rose-600">
              {activeErrors.length} questão(ões) ativa(s) para refazer
            </div>
          </div>

          <button
            type="button"
            disabled={createSim.isPending || activeErrors.length === 0}
            onClick={() => void launchSimulation('error_notebook')}
            className="mt-6 w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white text-sm font-bold flex items-center justify-center gap-2 transition"
          >
            <Play className="w-4 h-4" />
            {activeErrors.length > 0 ? 'Refazer Erros Agora' : 'Nenhum erro pendente'}
          </button>
        </div>
      </div>

      {/* Gerador Personalizado */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="w-5 h-5 text-blue-600" />
          <h2 className="font-bold text-slate-900 text-base">Montar Simulado Personalizado</h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {disciplines.map((d) => {
            const active = customDiscIds.includes(d.id);
            return (
              <button
                key={d.id}
                type="button"
                onClick={() =>
                  setCustomDiscIds((prev) =>
                    prev.includes(d.id) ? prev.filter((id) => id !== d.id) : [...prev, d.id],
                  )
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
                }`}
              >
                {d.name} (Peso {Number(d.weight)})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="flex items-center gap-2 font-semibold text-slate-700">
              Quantidade:
              <select
                value={customCount}
                onChange={(e) => setCustomCount(Number(e.target.value))}
                className="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white"
              >
                {[5, 10, 15, 20, 30, 60].map((n) => (
                  <option key={n} value={n}>
                    Até {n} questões
                  </option>
                ))}
              </select>
            </label>

            <label className="inline-flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={customTimed}
                onChange={(e) => setCustomTimed(e.target.checked)}
                className="rounded border-slate-300 text-blue-600"
              />
              Usar cronômetro regressivo (3 min/questão)
            </label>
          </div>

          <button
            type="button"
            disabled={createSim.isPending || allQuestions.length === 0}
            onClick={() => void launchSimulation('custom')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
          >
            Gerar Simulado Personalizado
          </button>
        </div>
      </div>

      {/* Histórico */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center gap-2">
          <History className="w-5 h-5 text-slate-500" />
          <h2 className="font-bold text-slate-900 text-base">Histórico de Simulados</h2>
        </div>

        {simulations.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            Você ainda não realizou nenhum simulado. Escolha um dos modos acima para começar!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {simulations.map((sim) => (
              <div
                key={sim.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50/70"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{sim.title}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        sim.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {sim.status === 'completed' ? 'Concluído' : 'Em andamento'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {SIMULATION_MODE_LABELS[sim.mode]} • Iniciado em {formatDateTimeBR(sim.started_at)} •
                    Tempo: {formatDuration(sim.time_spent_seconds)}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {sim.status === 'completed' && (
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-slate-900 tabular-nums">
                        {Number(sim.weighted_score).toFixed(1)} / {Number(sim.max_weighted_score).toFixed(1)} pts
                      </div>
                      <div className="text-[11px] text-emerald-700 font-semibold">
                        {Number(sim.accuracy_percentage).toFixed(0)}% ({sim.correct_count}/{sim.total_questions})
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveSimulation(sim)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-blue-400 text-xs font-semibold text-blue-700 bg-white transition"
                  >
                    {sim.status === 'completed' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Ver Gabarito
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" /> Retomar
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
