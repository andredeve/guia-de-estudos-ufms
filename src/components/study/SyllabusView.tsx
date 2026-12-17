import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Filter,
  HelpCircle,
  Search,
} from 'lucide-react';
import {
  useAllQuestions,
  useAllSummariesMeta,
  useDisciplines,
  useTopics,
  useUserProgressList,
} from '../../hooks/useStudyData';
import { getDisciplinePointsLabel } from '../../lib/scoring';
import { SummaryReader } from './SummaryReader';
import { AcronymText } from '../common/AcronymText';

interface SyllabusViewProps {
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
}

export function SyllabusView({ selectedTopicId, onSelectTopic }: SyllabusViewProps) {
  const { data: disciplines = [], isLoading: loadingDisc } = useDisciplines();
  const { data: topics = [], isLoading: loadingTopics } = useTopics();
  const { data: summariesMeta = [] } = useAllSummariesMeta();
  const { data: questions = [] } = useAllQuestions();
  const { data: progressList = [] } = useUserProgressList();

  const [weightFilter, setWeightFilter] = useState<'all' | 'high_weight'>('all');
  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [expandedParents, setExpandedParents] = useState<Record<string, boolean>>({});

  const summaryTopicIds = useMemo(
    () => new Set(summariesMeta.map((s) => s.topic_id)),
    [summariesMeta],
  );

  const progressByTopic = useMemo(
    () => new Map(progressList.map((p) => [p.topic_id, p])),
    [progressList],
  );

  const questionCountByTopic = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of questions) {
      map.set(q.topic_id, (map.get(q.topic_id) ?? 0) + 1);
    }
    return map;
  }, [questions]);

  const selectedTopic = topics.find((t) => t.id === selectedTopicId) ?? null;
  const selectedDiscipline = selectedTopic
    ? disciplines.find((d) => d.id === selectedTopic.discipline_id) ?? null
    : null;

  if (selectedTopic && selectedDiscipline) {
    const childTopicIds = topics
      .filter((t) => t.parent_topic_id === selectedTopic.id)
      .map((t) => t.id);

    return (
      <SummaryReader
        topic={selectedTopic}
        discipline={selectedDiscipline}
        childTopicIds={childTopicIds}
        progress={progressByTopic.get(selectedTopic.id)}
        onBack={() => onSelectTopic(null)}
      />
    );
  }

  if (loadingDisc || loadingTopics) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-14 bg-slate-200 rounded-xl" />
        <div className="h-44 bg-slate-200 rounded-2xl" />
        <div className="h-44 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  const normalizedSearch = search.trim().toLowerCase();

  const visibleDisciplines = disciplines.filter((d) => {
    if (weightFilter === 'high_weight' && !d.is_high_weight) return false;
    if (disciplineFilter !== 'all' && d.id !== disciplineFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Ementa Interativa &amp; Resumos — Cargo 503
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Estude os resumos em Markdown, revise os mapas mentais e faça a bateria de fixação de cada tópico.
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar tópico (ex: IN 94, Scrum, ISO 25010, PCCTAE)..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setWeightFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition ${
                weightFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Todas (100 pts)
            </button>
            <button
              type="button"
              onClick={() => setWeightFilter('high_weight')}
              className={`px-3 py-1.5 rounded-lg transition ${
                weightFilter === 'high_weight'
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              Somente Peso 2 (80 pts)
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={disciplineFilter}
              onChange={(e) => setDisciplineFilter(e.target.value)}
              className="text-xs font-semibold border border-slate-300 rounded-xl px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todas as disciplinas</option>
              {disciplines.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Árvore por Disciplina */}
      <div className="space-y-5">
        {visibleDisciplines.map((discipline) => {
          const discTopics = topics.filter((t) => t.discipline_id === discipline.id);
          const rootTopics = discTopics.filter((t) => !t.parent_topic_id);

          const matchesSearch = (text: string) =>
            !normalizedSearch || text.toLowerCase().includes(normalizedSearch);

          const filteredRoots = rootTopics.filter((root) => {
            const children = discTopics.filter((c) => c.parent_topic_id === root.id);
            return (
              matchesSearch(`${root.code} ${root.title} ${root.description ?? ''}`) ||
              children.some((c) => matchesSearch(`${c.code} ${c.title} ${c.description ?? ''}`))
            );
          });

          if (filteredRoots.length === 0) return null;

          const reviewedCount = discTopics.filter((t) => {
            const p = progressByTopic.get(t.id);
            return p?.is_read || p?.status === 'reviewed' || p?.status === 'mastered';
          }).length;

          return (
            <section
              key={discipline.id}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className="w-3 h-10 rounded-full shrink-0 mt-0.5"
                    style={{ backgroundColor: discipline.color_hex }}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold text-slate-900 text-lg">{discipline.name}</h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          discipline.is_high_weight
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {getDisciplinePointsLabel(discipline)}
                      </span>
                    </div>
                    {discipline.description && (
                      <p className="text-xs text-slate-500 mt-1">
                        <AcronymText text={discipline.description} discipline={discipline.code} />
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-xs font-semibold text-slate-600 shrink-0">
                  {reviewedCount}/{discTopics.length} tópicos revisados
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {filteredRoots.map((root) => {
                  const children = discTopics.filter((c) => c.parent_topic_id === root.id);
                  const isExpanded = expandedParents[root.id] ?? true;
                  const rootProg = progressByTopic.get(root.id);
                  const rootReviewed = Boolean(
                    rootProg?.is_read || rootProg?.status === 'reviewed' || rootProg?.status === 'mastered',
                  );
                  const rootHasSummary = summaryTopicIds.has(root.id);
                  const rootQCount =
                    (questionCountByTopic.get(root.id) ?? 0) +
                    children.reduce((acc, c) => acc + (questionCountByTopic.get(c.id) ?? 0), 0);

                  return (
                    <div key={root.id} className="p-4 sm:px-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          {children.length > 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedParents((prev) => ({
                                  ...prev,
                                  [root.id]: !isExpanded,
                                }))
                              }
                              className="mt-0.5 p-1 rounded hover:bg-slate-100 text-slate-500"
                              aria-label="Expandir subtópicos"
                            >
                              {isExpanded ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </button>
                          ) : (
                            <div className="w-6" />
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                                {root.code}
                              </span>
                              {rootReviewed && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Revisado
                                </span>
                              )}
                              {rootHasSummary && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                                  <FileText className="w-3 h-3" />
                                  Resumo
                                </span>
                              )}
                              {rootQCount > 0 && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                                  <HelpCircle className="w-3 h-3" />
                                  {rootQCount} questão(ões)
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onSelectTopic(root.id)}
                              className="text-left font-bold text-slate-900 hover:text-blue-700 text-sm sm:text-base mt-1 block transition"
                            >
                              <AcronymText text={root.title} discipline={discipline.code} />
                            </button>
                            {root.description && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                <AcronymText text={root.description} discipline={discipline.code} />
                              </p>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectTopic(root.id)}
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-xs font-semibold text-blue-700 transition"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Abrir
                        </button>
                      </div>

                      {/* Subtópicos */}
                      {children.length > 0 && isExpanded && (
                        <div className="mt-3 ml-6 sm:ml-9 pl-4 border-l-2 border-slate-200 space-y-2">
                          {children.map((child) => {
                            const cProg = progressByTopic.get(child.id);
                            const cReviewed = Boolean(
                              cProg?.is_read || cProg?.status === 'reviewed' || cProg?.status === 'mastered',
                            );
                            const cHasSummary = summaryTopicIds.has(child.id);
                            const cQCount = questionCountByTopic.get(child.id) ?? 0;

                            return (
                              <div
                                key={child.id}
                                onClick={() => onSelectTopic(child.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') onSelectTopic(child.id);
                                }}
                                className="p-3 rounded-xl bg-slate-50/80 hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-300 flex items-center justify-between gap-3 cursor-pointer transition"
                              >
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[11px] font-bold text-slate-500">
                                      {child.code}
                                    </span>
                                    {cReviewed && (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full">
                                        <CheckCircle2 className="w-3 h-3" />
                                        Revisado
                                      </span>
                                    )}
                                    {cHasSummary && (
                                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded-full">
                                        Resumo pronto
                                      </span>
                                    )}
                                    {cQCount > 0 && (
                                      <span className="text-[10px] font-semibold text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded-full">
                                        {cQCount} fixação
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-sm font-semibold text-slate-800 mt-0.5">
                                    <AcronymText text={child.title} discipline={discipline.code} />
                                  </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
