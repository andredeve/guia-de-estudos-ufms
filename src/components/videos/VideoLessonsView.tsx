import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Film,
  Flame,
  HelpCircle,
  Play,
  PlayCircle,
  RefreshCw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  EDITAL_DISCIPLINE_SECTIONS,
  UFMS_EDITAL_CHECKLIST_ITEMS,
  type EditalDisciplineCode,
} from '../../data/ufmsEditalChecklist';
import { useEditalItemContent } from '../../hooks/useEditalItemState';
import {
  useEditalChecklist,
  useUpdateEditalChecklistItem,
} from '../../hooks/useEditalChecklist';
import {
  useVideoLessonsProgress,
  useVideoMediaManifest,
} from '../../hooks/useVideoLessonState';
import type { EditalStudyTab } from '../../types/editalContent';
import { AiVideoLessonPlayer } from './AiVideoLessonPlayer';
import { AcronymText } from '../common/AcronymText';

type DisciplineFilter = 'all' | 'high_weight' | EditalDisciplineCode;
type WatchFilter = 'all' | 'pending' | 'watched';

interface VideoLessonsViewProps {
  onOpenChecklistItem?: (itemId: string, tab: EditalStudyTab) => void;
}

export function VideoLessonsView({ onOpenChecklistItem }: VideoLessonsViewProps) {
  const {
    progressMap,
    watchedCount,
    prefs,
    getLessonProgress,
    updateLessonProgress,
    toggleWatched,
    setCustomVideoUrl,
    updatePrefs,
  } = useVideoLessonsProgress();
  const { data: manifest = {} } = useVideoMediaManifest();
  const { data: checklistData } = useEditalChecklist();
  const updateChecklistItem = useUpdateEditalChecklistItem();

  const [disciplineFilter, setDisciplineFilter] = useState<DisciplineFilter>('all');
  const [watchFilter, setWatchFilter] = useState<WatchFilter>('all');
  const [search, setSearch] = useState('');

  // Seleciona inicialmente a primeira aula pendente ou a última visitada
  const [selectedItemId, setSelectedItemId] = useState<string>(() => {
    const firstPending = UFMS_EDITAL_CHECKLIST_ITEMS.find(
      (i) => !progressMap[i.id]?.watched,
    );
    return firstPending?.id ?? UFMS_EDITAL_CHECKLIST_ITEMS[0].id;
  });

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return UFMS_EDITAL_CHECKLIST_ITEMS.filter((item) => {
      const sec = EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === item.disciplineCode);
      if (disciplineFilter === 'high_weight' && sec?.weight !== 2) return false;
      if (
        disciplineFilter !== 'all' &&
        disciplineFilter !== 'high_weight' &&
        item.disciplineCode !== disciplineFilter
      ) {
        return false;
      }

      const isWatched = Boolean(progressMap[item.id]?.watched);
      if (watchFilter === 'pending' && isWatched) return false;
      if (watchFilter === 'watched' && !isWatched) return false;

      if (q) {
        const hay = `${item.title} ${item.groupTitle} ${item.disciplineCode}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [disciplineFilter, watchFilter, search, progressMap]);

  const activeItem =
    UFMS_EDITAL_CHECKLIST_ITEMS.find((i) => i.id === selectedItemId) ??
    filteredItems[0] ??
    UFMS_EDITAL_CHECKLIST_ITEMS[0];

  const activeSection =
    EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === activeItem.disciplineCode) ??
    EDITAL_DISCIPLINE_SECTIONS[0];

  const { data: content, isLoading, isError } = useEditalItemContent(activeItem.id);

  const activeChecklistProgress = checklistData?.items?.[activeItem.id] ?? {
    item_id: activeItem.id,
    theory_done: false,
    review_done: false,
    questions_done: false,
    notes: '',
  };

  // Navegação respeita a playlist filtrada (se o item estiver nela); senão segue a ordem geral do edital
  const navList = filteredItems.some((i) => i.id === activeItem.id)
    ? filteredItems
    : UFMS_EDITAL_CHECKLIST_ITEMS;
  const activeNavIdx = navList.findIndex((i) => i.id === activeItem.id);
  const hasPrev = activeNavIdx > 0;
  const hasNext = activeNavIdx >= 0 && activeNavIdx < navList.length - 1;

  const handlePrevLesson = () => {
    if (hasPrev) setSelectedItemId(navList[activeNavIdx - 1].id);
  };
  const handleNextLesson = () => {
    if (hasNext) setSelectedItemId(navList[activeNavIdx + 1].id);
  };

  // Métricas gerais
  const totalLessons = UFMS_EDITAL_CHECKLIST_ITEMS.length;
  const watchedPct = Math.round((watchedCount / totalLessons) * 100);
  const neuralReadyCount = Object.values(manifest).filter(
    (m) => m.audioSlides && m.audioSlides.length > 0,
  ).length;

  const handleContinueNextPending = () => {
    const nextPending = UFMS_EDITAL_CHECKLIST_ITEMS.find((i) => !progressMap[i.id]?.watched);
    if (nextPending) {
      setDisciplineFilter('all');
      setWatchFilter('all');
      setSearch('');
      setSelectedItemId(nextPending.id);
    }
  };

  const handleMarkTheoryDone = () => {
    updateChecklistItem.mutate({
      ...activeChecklistProgress,
      theory_done: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho / Hero da Biblioteca de Videoaulas */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-[11px] font-bold text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Estúdio IA • 100% do Edital 152/2026
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Videoaulas IA — Cargo 503
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Todas as <strong>{totalLessons} aulas</strong> geradas automaticamente a partir da
              teoria, quadros comparativos, mapas mentais, pegadinhas FAPEC e questões comentadas
              — com narração PT-BR, legendas sincronizadas e modo híbrido para Edge TTS / MP4 / YouTube.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleContinueNextPending}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold shadow-md transition"
            >
              <Play className="w-4 h-4 fill-white" />
              Próxima Aula Pendente
            </button>
            <button
              type="button"
              onClick={() => {
                setDisciplineFilter('high_weight');
                setWatchFilter('pending');
                const firstHigh = UFMS_EDITAL_CHECKLIST_ITEMS.find((i) => {
                  const s = EDITAL_DISCIPLINE_SECTIONS.find((d) => d.code === i.disciplineCode);
                  return s?.weight === 2 && !progressMap[i.id]?.watched;
                });
                if (firstHigh) setSelectedItemId(firstHigh.id);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-600/90 hover:bg-violet-500 text-white text-xs sm:text-sm font-bold transition"
            >
              <Flame className="w-4 h-4" />
              Maratona Peso 2 (80 pts)
            </button>
          </div>
        </div>

        {/* Barra de progresso das videoaulas */}
        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="sm:col-span-2 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">
                Progresso das Videoaulas ({watchedCount} de {totalLessons} assistidas)
              </span>
              <span className="font-extrabold text-emerald-400 tabular-nums">{watchedPct}%</span>
            </div>
            <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${watchedPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center sm:justify-end gap-2 text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 font-semibold">
              {totalLessons} aulas prontas
            </span>
            {neuralReadyCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold">
                <Volume2 className="w-3 h-3" />
                {neuralReadyCount} com Voz Neural
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Corpo Principal: Player à esquerda (8 cols) + Playlist à direita (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Coluna do Player */}
        <div className="xl:col-span-8 space-y-4">
          {/* Cabeçalho da Aula Atual */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: activeSection.colorHex }}
                >
                  {activeSection.code} • Peso {activeSection.weight}
                </span>
                <span className="text-xs font-semibold text-slate-500 truncate">
                  {activeItem.groupTitle}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1 leading-snug">
                {activeItem.title}
              </h2>
            </div>

            {onOpenChecklistItem && (
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenChecklistItem(activeItem.id, 'theory')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Teoria
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChecklistItem(activeItem.id, 'review')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Revisão
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChecklistItem(activeItem.id, 'questions')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Questões
                </button>
              </div>
            )}
          </div>

          {isLoading && (
            <div className="bg-slate-900 rounded-2xl aspect-video flex flex-col items-center justify-center text-slate-300 gap-3 animate-pulse">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs font-semibold">Montando roteiro e slides da videoaula IA...</span>
            </div>
          )}

          {!isLoading && (isError || !content) && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
              <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
              <p className="text-sm font-bold text-rose-900 mt-2">
                Não foi possível carregar o conteúdo desta videoaula.
              </p>
            </div>
          )}

          {!isLoading && content && (
            <AiVideoLessonPlayer
              item={activeItem}
              section={activeSection}
              content={content}
              progress={getLessonProgress(activeItem.id)}
              prefs={prefs}
              manifestEntry={manifest[activeItem.id]}
              hasPrevLesson={hasPrev}
              hasNextLesson={hasNext}
              theoryDone={activeChecklistProgress.theory_done}
              onPrevLesson={handlePrevLesson}
              onNextLesson={handleNextLesson}
              onUpdateProgress={(patch) => updateLessonProgress(activeItem.id, patch)}
              onToggleWatched={(val) => toggleWatched(activeItem.id, val)}
              onSetCustomVideoUrl={(url) => setCustomVideoUrl(activeItem.id, url)}
              onUpdatePrefs={updatePrefs}
              onMarkTheoryDone={handleMarkTheoryDone}
              onOpenStudyTab={
                onOpenChecklistItem
                  ? (tab) => onOpenChecklistItem(activeItem.id, tab)
                  : undefined
              }
            />
          )}
        </div>

        {/* Coluna da Playlist */}
        <aside className="xl:col-span-4 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col xl:sticky xl:top-6">
          <div className="p-4 border-b border-slate-200 space-y-3 bg-slate-50/70">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <PlayCircle className="w-4 h-4 text-blue-600" />
                Playlist do Edital
              </h3>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {filteredItems.length} aulas
              </span>
            </div>

            {/* Busca */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar tópico, PMBOK, Scrum, Lei 8.112..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filtros de Disciplina */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Todas' },
                  { id: 'high_weight', label: 'Peso 2' },
                  { id: 'ESP', label: 'ESP' },
                  { id: 'LEG', label: 'LEG' },
                  { id: 'RLM', label: 'RLM' },
                  { id: 'POR', label: 'POR' },
                  { id: 'ING', label: 'ING' },
                ] as { id: DisciplineFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDisciplineFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    disciplineFilter === f.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Filtro Assistidas / Pendentes */}
            <div className="grid grid-cols-3 gap-1 bg-slate-200/70 p-1 rounded-xl">
              {(
                [
                  { id: 'all', label: 'Todas' },
                  { id: 'pending', label: 'Pendentes' },
                  { id: 'watched', label: 'Assistidas' },
                ] as { id: WatchFilter; label: string }[]
              ).map((wf) => (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => setWatchFilter(wf.id)}
                  className={`py-1 rounded-lg text-[11px] font-bold transition ${
                    watchFilter === wf.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {wf.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de Aulas */}
          <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Nenhuma videoaula encontrada com os filtros atuais.
              </div>
            ) : (
              filteredItems.map((item, idx) => {
                const sec = EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === item.disciplineCode);
                const prog = progressMap[item.id];
                const isActive = item.id === activeItem.id;
                const isWatched = Boolean(prog?.watched);
                const hasCustom = Boolean(
                  prog?.customVideoUrl || manifest[item.id]?.mp4Url || manifest[item.id]?.youtubeUrl,
                );
                const hasNeural = Boolean(manifest[item.id]?.audioSlides?.length);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItemId(item.id)}
                    className={`w-full px-4 py-3 flex items-start gap-3 text-left transition ${
                      isActive
                        ? 'bg-blue-50 border-l-4 border-l-blue-600'
                        : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs font-extrabold ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : isWatched
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isWatched ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : isActive ? (
                        <Play className="w-3.5 h-3.5 fill-white" />
                      ) : (
                        idx + 1
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className="px-1.5 py-0.5 rounded text-[10px] font-extrabold text-white"
                          style={{ backgroundColor: sec?.colorHex ?? '#2563EB' }}
                        >
                          {item.disciplineCode}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate max-w-[160px]">
                          {item.groupTitle}
                        </span>
                        {hasNeural && (
                          <span
                            title="Áudio Neural Edge TTS pronto"
                            className="inline-flex items-center text-emerald-600"
                          >
                            <Volume2 className="w-3 h-3" />
                          </span>
                        )}
                        {hasCustom && (
                          <span
                            title="Vídeo MP4 / YouTube vinculado"
                            className="inline-flex items-center text-rose-600"
                          >
                            <Film className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-xs font-bold mt-1 leading-snug ${
                          isActive ? 'text-blue-900' : 'text-slate-800'
                        }`}
                      >
                        <AcronymText text={item.title} discipline={item.disciplineCode} />
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
