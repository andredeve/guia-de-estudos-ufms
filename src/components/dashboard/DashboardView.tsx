import {
  AlertCircle,
  ArrowRight,
  BookCheck,
  Flame,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useDisciplinePerformance, useTopicPerformance } from '../../hooks/useStudyData';
import { useErrorNotebook, useSimulationsList } from '../../hooks/useSimulations';
import { formatDateBR, UFMS_EXAM_MAX_POINTS } from '../../lib/scoring';
import { ExamCountdownBanner } from '../schedule/ExamCountdownBanner';

interface DashboardViewProps {
  onOpenTopic: (topicId: string) => void;
  onStartSimulationHub: () => void;
  onOpenErrorNotebook: () => void;
  onOpenSchedule: () => void;
}

export function DashboardView({
  onOpenTopic,
  onStartSimulationHub,
  onOpenErrorNotebook,
  onOpenSchedule,
}: DashboardViewProps) {
  const { data: disciplinePerf = [], isLoading: loadingPerf, error: perfError } = useDisciplinePerformance();
  const { data: topicPerf = [] } = useTopicPerformance();
  const { data: simulations = [] } = useSimulationsList();
  const { data: errors = [] } = useErrorNotebook();

  if (loadingPerf) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-28 bg-slate-200 rounded-2xl" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-slate-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (perfError) {
    return (
      <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600" />
          Banco de dados ainda não inicializado no Supabase
        </h2>
        <p className="text-sm mt-2 leading-relaxed">
          Não foi possível consultar as views do esquema no seu projeto Supabase. Execute os dois scripts SQL no{' '}
          <strong>SQL Editor</strong> do painel do Supabase:
        </p>
        <ol className="list-decimal list-inside text-sm mt-3 space-y-1 font-medium">
          <li>
            <code>supabase/migrations/20260101000000_initial_schema.sql</code>
          </li>
          <li>
            <code>supabase/seed.sql</code>
          </li>
        </ol>
        <p className="text-xs text-amber-700 mt-3">Detalhe técnico: {String(perfError.message)}</p>
      </div>
    );
  }

  const totalProjectedPoints = disciplinePerf.reduce((acc, d) => acc + Number(d.projected_points || 0), 0);
  const totalAttempts = disciplinePerf.reduce((acc, d) => acc + Number(d.total_attempts || 0), 0);
  const totalCorrect = disciplinePerf.reduce((acc, d) => acc + Number(d.correct_attempts || 0), 0);
  const overallAccuracy = totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0;

  const highWeightPerf = disciplinePerf.filter((d) => d.is_high_weight);
  const highWeightProjected = highWeightPerf.reduce((acc, d) => acc + Number(d.projected_points || 0), 0);
  const highWeightMax = highWeightPerf.reduce((acc, d) => acc + Number(d.max_points || 0), 0);

  const totalTopics = disciplinePerf.reduce((acc, d) => acc + Number(d.total_topics || 0), 0);
  const studiedTopics = disciplinePerf.reduce((acc, d) => acc + Number(d.studied_topics || 0), 0);

  const activeErrors = errors.filter((e) => e.status === 'active');
  const dueTodayErrors = activeErrors.filter((e) => new Date(e.next_review_at) <= new Date());

  const completedSims = simulations
    .filter((s) => s.status === 'completed')
    .slice()
    .reverse()
    .map((s, idx) => ({
      name: `#${idx + 1} (${formatDateBR(s.completed_at)})`,
      nota: Number(s.weighted_score),
      acuracia: Number(s.accuracy_percentage),
      max: Number(s.max_weighted_score),
    }));

  const barData = disciplinePerf.map((d) => ({
    code: d.code,
    name: d.name,
    projetado: Number(d.projected_points),
    maximo: Number(d.max_points),
    acuracia: Number(d.accuracy_percentage),
    color: d.color_hex,
    weight: Number(d.weight),
  }));

  const alertTopics = topicPerf
    .filter((t) => t.performance_alert !== 'healthy')
    .sort((a, b) => {
      const rank = { critical: 0, attention: 1, not_practiced_high_weight: 2, healthy: 3 };
      const diff = rank[a.performance_alert] - rank[b.performance_alert];
      if (diff !== 0) return diff;
      return Number(b.discipline_weight) - Number(a.discipline_weight);
    })
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Contagem Regressiva Oficial da Prova (17/01/2027 às 08h00 MS) */}
      <ExamCountdownBanner onOpenSchedule={onOpenSchedule} />

      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Dashboard de Desempenho Ponderado
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Projeção em tempo real na escala oficial do Edital UFMS 2026 — Cargo 503 (0 a 100 pontos).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onStartSimulationHub}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition"
          >
            <Flame className="w-4 h-4" />
            Novo Simulado
          </button>
          {activeErrors.length > 0 && (
            <button
              type="button"
              onClick={onOpenErrorNotebook}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-sm font-semibold transition"
            >
              Revisar {activeErrors.length} erro(s)
            </button>
          )}
        </div>
      </div>

      {/* Cards de KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">
              Nota Projetada UFMS
            </span>
            <Trophy className="w-5 h-5 text-amber-300" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tabular-nums">
              {totalProjectedPoints.toFixed(1)}
            </span>
            <span className="text-sm text-blue-200 font-medium">/ {UFMS_EXAM_MAX_POINTS} pts</span>
          </div>
          <div className="mt-3 w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-300 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, totalProjectedPoints)}%` }}
            />
          </div>
          <p className="text-[11px] text-blue-100 mt-2">
            Baseado em {totalAttempts} questão(ões) respondida(s) ponderadas pelo peso do edital.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Foco Peso 2 (80% da Prova)
            </span>
            <Target className="w-5 h-5 text-violet-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {highWeightProjected.toFixed(1)}
            </span>
            <span className="text-sm text-slate-400 font-medium">/ {highWeightMax} pts</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Específicos (40) + Legislação (20) + RLM (20)
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Progresso da Ementa
            </span>
            <BookCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {studiedTopics}
            </span>
            <span className="text-sm text-slate-400 font-medium">/ {totalTopics} tópicos</span>
          </div>
          <div className="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${totalTopics > 0 ? (studiedTopics / totalTopics) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Taxa de Acerto & Erros
            </span>
            <TrendingUp className="w-5 h-5 text-cyan-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {overallAccuracy.toFixed(0)}%
            </span>
            <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              {dueTodayErrors.length} revisão hoje
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {activeErrors.length} questão(ões) ativa(s) no Caderno de Erros
          </p>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div className="mb-4">
            <h2 className="font-bold text-slate-900 text-base">
              Pontos Projetados vs. Pontos Máximos por Disciplina
            </h2>
            <p className="text-xs text-slate-500">
              Visualize onde ganhar mais pontos reais na prova (Conhecimentos Específicos vale 40 pontos!).
            </p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="code" tick={{ fontSize: 12, fill: '#475569', fontWeight: 600 }} />
                <YAxis domain={[0, 45]} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value: number, name: string) => [
                    `${Number(value).toFixed(1)} pts`,
                    name === 'projetado' ? 'Nota Projetada' : 'Máximo do Edital',
                  ]}
                  labelFormatter={(code) => barData.find((b) => b.code === code)?.name ?? String(code)}
                />
                <Legend
                  formatter={(val) => (val === 'projetado' ? 'Nota Projetada' : 'Máximo do Edital')}
                />
                <Bar dataKey="maximo" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
                <Bar dataKey="projetado" radius={[6, 6, 0, 0]}>
                  {barData.map((entry) => (
                    <Cell key={entry.code} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col">
          <div className="mb-4">
            <h2 className="font-bold text-slate-900 text-base">Evolução nos Simulados</h2>
            <p className="text-xs text-slate-500">
              Histórico de taxa de acerto (%) e pontos ponderados nos simulados concluídos.
            </p>
          </div>
          {completedSims.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-sm font-semibold text-slate-700">Nenhum simulado concluído ainda</p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Realize um simulado no modo Prova Real ou Foco Peso 2 para acompanhar sua curva de evolução.
              </p>
              <button
                type="button"
                onClick={onStartSimulationHub}
                className="mt-4 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
              >
                Iniciar Primeiro Simulado
              </button>
            </div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={completedSims} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="acuracia"
                    name="Acurácia (%)"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="nota"
                    name="Pontos Ponderados"
                    stroke="#7c3aed"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Tabela de Disciplinas + Alertas de Tópicos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h2 className="font-bold text-slate-900 text-base">Desempenho Detalhado por Disciplina</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold">Disciplina</th>
                  <th className="text-center px-3 py-3 font-semibold">Peso</th>
                  <th className="text-center px-3 py-3 font-semibold">Questões</th>
                  <th className="text-center px-3 py-3 font-semibold">Acerto</th>
                  <th className="text-right px-5 py-3 font-semibold">Projeção</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {disciplinePerf.map((d) => (
                  <tr key={d.discipline_id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: d.color_hex }}
                        />
                        <div>
                          <div className="font-semibold text-slate-900">{d.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {d.studied_topics}/{d.total_topics} tópicos revisados
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                          d.is_high_weight
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        Peso {Number(d.weight)}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center text-slate-600 tabular-nums">
                      {d.correct_attempts}/{d.total_attempts}
                    </td>
                    <td className="px-3 py-3.5 text-center font-semibold tabular-nums">
                      <span
                        className={
                          Number(d.accuracy_percentage) >= 75
                            ? 'text-emerald-600'
                            : Number(d.accuracy_percentage) >= 50
                              ? 'text-amber-600'
                              : 'text-slate-500'
                        }
                      >
                        {Number(d.accuracy_percentage).toFixed(0)}%
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold text-slate-900 tabular-nums">
                      {Number(d.projected_points).toFixed(1)}{' '}
                      <span className="text-xs font-normal text-slate-400">/ {Number(d.max_points)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-slate-900 text-base">Alertas de Prioridade</h2>
              <p className="text-xs text-slate-500">Tópicos de Peso 2 ou com baixo rendimento</p>
            </div>
            <AlertCircle className="w-5 h-5 text-amber-500" />
          </div>

          {alertTopics.length === 0 ? (
            <div className="p-6 text-center text-sm text-emerald-700 bg-emerald-50 rounded-xl">
              Excelente! Nenhum tópico crítico detectado no momento.
            </div>
          ) : (
            <div className="space-y-2.5">
              {alertTopics.map((topic) => {
                const badgeMap = {
                  critical: {
                    label: `Crítico (${Number(topic.accuracy_percentage ?? 0).toFixed(0)}%)`,
                    cls: 'bg-rose-100 text-rose-700',
                  },
                  attention: {
                    label: `Atenção (${Number(topic.accuracy_percentage ?? 0).toFixed(0)}%)`,
                    cls: 'bg-amber-100 text-amber-700',
                  },
                  not_practiced_high_weight: {
                    label: 'Peso 2 • Não praticado',
                    cls: 'bg-violet-100 text-violet-700',
                  },
                  healthy: { label: 'Saudável', cls: 'bg-emerald-100 text-emerald-700' },
                }[topic.performance_alert];

                return (
                  <div
                    key={topic.topic_id}
                    className="p-3 rounded-xl border border-slate-200 hover:border-blue-300 bg-slate-50/60 flex items-center justify-between gap-3 transition"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold text-slate-500">{topic.topic_code}</span>
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${badgeMap.cls}`}>
                          {badgeMap.label}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-slate-800 mt-1 line-clamp-1">
                        {topic.topic_title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenTopic(topic.topic_id)}
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold text-blue-700 transition"
                    >
                      Estudar
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
