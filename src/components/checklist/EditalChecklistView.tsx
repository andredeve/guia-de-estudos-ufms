import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CloudOff,
  ExternalLink,
  HelpCircle,
  ListChecks,
  RefreshCw,
  Save,
  Search,
  StickyNote,
} from 'lucide-react';
import {
  EDITAL_DISCIPLINE_SECTIONS,
  UFMS_EDITAL_CHECKLIST_ITEMS,
  type EditalChecklistItem,
  type EditalDisciplineCode,
} from '../../data/ufmsEditalChecklist';
import {
  useEditalChecklist,
  useUpdateEditalChecklistItem,
  type EditalChecklistProgress,
} from '../../hooks/useEditalChecklist';

type StatusFilter = 'all' | 'pending' | 'partial' | 'done';

function emptyProgress(itemId: string): EditalChecklistProgress {
  return {
    item_id: itemId,
    theory_done: false,
    review_done: false,
    questions_done: false,
    notes: '',
  };
}

function getItemCompletionScore(p: EditalChecklistProgress): number {
  let count = 0;
  if (p.theory_done) count += 1;
  if (p.review_done) count += 1;
  if (p.questions_done) count += 1;
  return count / 3;
}

export function EditalChecklistView() {
  const { data, isLoading } = useEditalChecklist();
  const updateItem = useUpdateEditalChecklistItem();

  const [search, setSearch] = useState('');
  const [disciplineFilter, setDisciplineFilter] = useState<'all' | 'high_weight' | EditalDisciplineCode>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [collapsedDisciplines, setCollapsedDisciplines] = useState<Record<string, boolean>>({});
  const [openNotesItemId, setOpenNotesItemId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});

  const progressMap = data?.items ?? {};
  const storageMode = data?.storageMode ?? 'supabase';

  const getProgress = (itemId: string): EditalChecklistProgress =>
    progressMap[itemId] ?? emptyProgress(itemId);

  const toggleField = (
    itemId: string,
    field: 'theory_done' | 'review_done' | 'questions_done',
  ) => {
    const current = getProgress(itemId);
    updateItem.mutate({
      ...current,
      [field]: !current[field],
    });
  };

  const toggleAllStages = (itemId: string) => {
    const current = getProgress(itemId);
    const allDone = current.theory_done && current.review_done && current.questions_done;
    updateItem.mutate({
      ...current,
      theory_done: !allDone,
      review_done: !allDone,
      questions_done: !allDone,
    });
  };

  const handleSaveNote = (itemId: string) => {
    const current = getProgress(itemId);
    const noteText = draftNotes[itemId] ?? current.notes;
    updateItem.mutate({
      ...current,
      notes: noteText,
    });
    setOpenNotesItemId(null);
  };

  // Métricas gerais e ponderadas pelos pesos do Edital UFMS
  const stats = useMemo(() => {
    const total = UFMS_EDITAL_CHECKLIST_ITEMS.length;
    let theoryCount = 0;
    let reviewCount = 0;
    let questionsCount = 0;
    let fullDoneCount = 0;

    // Cálculo ponderado (cada disciplina contribui proporcionalmente aos seus pontos no edital: 40/20/20/15/5)
    let weightedPointsCompleted = 0;

    for (const sec of EDITAL_DISCIPLINE_SECTIONS) {
      const secItems = UFMS_EDITAL_CHECKLIST_ITEMS.filter((i) => i.disciplineCode === sec.code);
      if (secItems.length === 0) continue;
      let secSum = 0;
      for (const item of secItems) {
        const p = progressMap[item.id] ?? emptyProgress(item.id);
        if (p.theory_done) theoryCount += 1;
        if (p.review_done) reviewCount += 1;
        if (p.questions_done) questionsCount += 1;
        if (p.theory_done && p.review_done && p.questions_done) fullDoneCount += 1;
        secSum += getItemCompletionScore(p);
      }
      weightedPointsCompleted += (secSum / secItems.length) * sec.maxPoints;
    }

    return {
      total,
      theoryPct: total > 0 ? Math.round((theoryCount / total) * 100) : 0,
      reviewPct: total > 0 ? Math.round((reviewCount / total) * 100) : 0,
      questionsPct: total > 0 ? Math.round((questionsCount / total) * 100) : 0,
      fullDoneCount,
      weightedPct: Math.round(weightedPointsCompleted),
    };
  }, [progressMap]);

  const normalizedSearch = search.trim().toLowerCase();

  const matchesItem = (item: EditalChecklistItem): boolean => {
    if (normalizedSearch) {
      const hay = `${item.groupTitle} ${item.title}`.toLowerCase();
      if (!hay.includes(normalizedSearch)) return false;
    }
    const p = getProgress(item.id);
    const doneStages = [p.theory_done, p.review_done, p.questions_done].filter(Boolean).length;
    if (statusFilter === 'pending' && doneStages !== 0) return false;
    if (statusFilter === 'partial' && (doneStages === 0 || doneStages === 3)) return false;
    if (statusFilter === 'done' && doneStages !== 3) return false;
    return true;
  };

  const visibleSections = EDITAL_DISCIPLINE_SECTIONS.filter((sec) => {
    if (disciplineFilter === 'high_weight') return sec.weight >= 2;
    if (disciplineFilter !== 'all') return sec.code === disciplineFilter;
    return true;
  });

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-28 bg-slate-200 rounded-2xl" />
        <div className="h-64 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full mb-1.5">
            <ListChecks className="w-3.5 h-3.5" />
            Edital Verticalizado Oficial • Cargo 503
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Checklist do Edital UFMS 2026
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Acompanhe cada tópico oficial da prova em 3 etapas: <strong>Teoria</strong>,{' '}
            <strong>Revisão</strong> e <strong>Questões</strong>.
          </p>
        </div>
      </div>

      {/* Aviso discreto caso a migration 002 ainda não tenha sido aplicada no Supabase */}
      {storageMode === 'local_fallback' && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
          <CloudOff className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Salvando localmente neste navegador:</strong> para sincronizar seu Checklist do
            Edital na nuvem em vários dispositivos, execute também a migration{' '}
            <code>supabase/migrations/20260102000000_edital_checklist.sql</code> no SQL Editor do
            Supabase.
          </div>
        </div>
      )}

      {/* Cards de Progresso */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="col-span-2 lg:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">
              Cobertura Ponderada do Edital
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tabular-nums">{stats.weightedPct}%</span>
            <span className="text-xs text-blue-200">
              ({stats.fullDoneCount}/{stats.total} tópicos 100% fechados)
            </span>
          </div>
          <div className="mt-3 w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-300 rounded-full transition-all duration-300"
              style={{ width: `${stats.weightedPct}%` }}
            />
          </div>
          <p className="text-[11px] text-blue-100 mt-2">
            Ponderado pelos 100 pontos reais da prova (Específicos 40%, Legislação 20%, RLM 20%).
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <BookOpen className="w-4 h-4 text-blue-600" />
            Teoria
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            {stats.theoryPct}%
          </div>
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${stats.theoryPct}%` }} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <RefreshCw className="w-4 h-4 text-violet-600" />
            Revisão
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            {stats.reviewPct}%
          </div>
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-600 rounded-full"
              style={{ width: `${stats.reviewPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm col-span-2 lg:col-span-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            Questões
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            {stats.questionsPct}%
          </div>
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full"
              style={{ width: `${stats.questionsPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Barra de Filtros */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrar item do edital (ex: BPMN, TDD, 94, 8.112, Crase)..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'Todos' },
                { id: 'pending', label: 'Não iniciados' },
                { id: 'partial', label: 'Em andamento' },
                { id: 'done', label: '100% Concluídos' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  statusFilter === st.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setDisciplineFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              disciplineFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Todas (100 pts)
          </button>
          <button
            type="button"
            onClick={() => setDisciplineFilter('high_weight')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              disciplineFilter === 'high_weight'
                ? 'bg-violet-600 text-white'
                : 'bg-violet-50 border border-violet-200 text-violet-700 hover:bg-violet-100'
            }`}
          >
            Somente Peso 2 (80 pts)
          </button>
          {EDITAL_DISCIPLINE_SECTIONS.map((sec) => (
            <button
              key={sec.code}
              type="button"
              onClick={() => setDisciplineFilter(sec.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                disciplineFilter === sec.code
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {sec.code} ({sec.maxPoints} pts)
            </button>
          ))}
        </div>
      </div>

      {/* Lista Verticalizada por Disciplina e Grupo */}
      <div className="space-y-5">
        {visibleSections.map((section) => {
          const allSectionItems = UFMS_EDITAL_CHECKLIST_ITEMS.filter(
            (i) => i.disciplineCode === section.code,
          );
          const filteredSectionItems = allSectionItems.filter(matchesItem);

          if (filteredSectionItems.length === 0) return null;

          // Agrupa mantendo a ordem original do edital
          const groups: { code: string; title: string; items: EditalChecklistItem[] }[] = [];
          for (const item of filteredSectionItems) {
            let grp = groups.find((g) => g.code === item.groupCode);
            if (!grp) {
              grp = { code: item.groupCode, title: item.groupTitle, items: [] };
              groups.push(grp);
            }
            grp.items.push(item);
          }

          const secScoreSum = allSectionItems.reduce(
            (acc, item) => acc + getItemCompletionScore(getProgress(item.id)),
            0,
          );
          const secPct =
            allSectionItems.length > 0 ? Math.round((secScoreSum / allSectionItems.length) * 100) : 0;
          const isCollapsed = Boolean(collapsedDisciplines[section.code]);

          return (
            <section
              key={section.code}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
            >
              {/* Header da Disciplina */}
              <button
                type="button"
                onClick={() =>
                  setCollapsedDisciplines((prev) => ({
                    ...prev,
                    [section.code]: !isCollapsed,
                  }))
                }
                className="w-full p-5 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50/70 transition border-b border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-10 rounded-full shrink-0"
                    style={{ backgroundColor: section.colorHex }}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold text-slate-900 text-base sm:text-lg">
                        {section.name}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          section.weight >= 2
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {section.questionCount}q • Peso {section.weight} ({section.maxPoints} pts)
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {allSectionItems.length} item(ns) no edital verticalizado
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-28 sm:w-36">
                    <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                      <span>Progresso</span>
                      <span>{secPct}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${secPct}%`, backgroundColor: section.colorHex }}
                      />
                    </div>
                  </div>
                  {isCollapsed ? (
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Grupos e Itens */}
              {!isCollapsed && (
                <div className="divide-y divide-slate-100">
                  {groups.map((grp) => (
                    <div key={grp.code} className="p-4 sm:p-5">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                        {grp.title}
                      </div>

                      <div className="space-y-2">
                        {grp.items.map((item) => {
                          const p = getProgress(item.id);
                          const allDone = p.theory_done && p.review_done && p.questions_done;
                          const isNoteOpen = openNotesItemId === item.id;
                          const hasNote = Boolean(p.notes && p.notes.trim());

                          return (
                            <div
                              key={item.id}
                              className={`rounded-xl border p-3 sm:px-4 transition ${
                                allDone
                                  ? 'bg-emerald-50/60 border-emerald-200'
                                  : 'bg-slate-50/60 border-slate-200/80 hover:border-blue-300'
                              }`}
                            >
                              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                                {/* Checkbox mestre + título + link oficial */}
                                <div className="flex items-start gap-3 min-w-0 flex-1">
                                  <button
                                    type="button"
                                    onClick={() => toggleAllStages(item.id)}
                                    title={
                                      allDone
                                        ? 'Desmarcar todas as etapas'
                                        : 'Marcar Teoria + Revisão + Questões'
                                    }
                                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                                      allDone
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'bg-white border-slate-300 hover:border-blue-500'
                                    }`}
                                  >
                                    {allDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                  </button>

                                  <div className="min-w-0 flex-1">
                                    <div
                                      className={`text-sm font-medium leading-snug ${
                                        allDone ? 'text-emerald-950 line-through opacity-80' : 'text-slate-800'
                                      }`}
                                    >
                                      {item.title}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3 mt-1">
                                      {item.officialUrl && (
                                        <a
                                          href={item.officialUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:underline"
                                        >
                                          <ExternalLink className="w-3 h-3" />
                                          Abrir ato oficial UFMS
                                        </a>
                                      )}
                                      {hasNote && !isNoteOpen && (
                                        <span className="text-[11px] text-amber-700 font-medium truncate max-w-md">
                                          Nota: {p.notes}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* 3 Etapas + Nota */}
                                <div className="flex flex-wrap items-center gap-1.5 pl-8 lg:pl-0 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => toggleField(item.id, 'theory_done')}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                      p.theory_done
                                        ? 'bg-blue-600 border-blue-600 text-white'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
                                    }`}
                                  >
                                    Teoria
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => toggleField(item.id, 'review_done')}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                      p.review_done
                                        ? 'bg-violet-600 border-violet-600 text-white'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-violet-400'
                                    }`}
                                  >
                                    Revisão
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => toggleField(item.id, 'questions_done')}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                                      p.questions_done
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-400'
                                    }`}
                                  >
                                    Questões
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!isNoteOpen) {
                                        setDraftNotes((prev) => ({
                                          ...prev,
                                          [item.id]: p.notes ?? '',
                                        }));
                                      }
                                      setOpenNotesItemId(isNoteOpen ? null : item.id);
                                    }}
                                    title="Adicionar observação rápida"
                                    className={`p-1.5 rounded-lg border transition ${
                                      hasNote || isNoteOpen
                                        ? 'bg-amber-50 border-amber-300 text-amber-700'
                                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'
                                    }`}
                                  >
                                    <StickyNote className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* Editor rápido de observação do item */}
                              {isNoteOpen && (
                                <div className="mt-3 pt-3 border-t border-slate-200 flex flex-col sm:flex-row gap-2">
                                  <input
                                    type="text"
                                    value={draftNotes[item.id] ?? ''}
                                    onChange={(e) =>
                                      setDraftNotes((prev) => ({
                                        ...prev,
                                        [item.id]: e.target.value,
                                      }))
                                    }
                                    placeholder="Anote páginas de PDF, artigos mais cobrados, pegadinhas..."
                                    className="flex-1 text-xs border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleSaveNote(item.id)}
                                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0"
                                  >
                                    <Save className="w-3.5 h-3.5" />
                                    Salvar Nota
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
