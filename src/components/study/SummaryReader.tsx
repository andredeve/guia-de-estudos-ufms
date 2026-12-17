import { useEffect, useState } from 'react';
import { AcronymText } from '../common/AcronymText';
import { MarkdownWithAcronyms } from '../common/MarkdownWithAcronyms';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  GitBranch,
  HelpCircle,
  Save,
  Sparkles,
  Star,
  StickyNote,
} from 'lucide-react';
import {
  useQuestionsByTopic,
  useSummaryByTopic,
  useUpsertUserProgress,
} from '../../hooks/useStudyData';
import type { Discipline, Topic, UserProgress } from '../../types/database';
import { useSupabaseTopicVisuals } from '../../hooks/useStudyVisuals';
import { FixationQuiz } from './FixationQuiz';
import { StudyVisualGallery } from './StudyVisualGallery';

interface SummaryReaderProps {
  topic: Topic;
  discipline: Discipline;
  childTopicIds: string[];
  progress: UserProgress | undefined;
  onBack: () => void;
}

type ReaderTab = 'summary' | 'mindmap' | 'checklist' | 'fixation';

export function SummaryReader({
  topic,
  discipline,
  childTopicIds,
  progress,
  onBack,
}: SummaryReaderProps) {
  const { data: summary, isLoading: loadingSummary } = useSummaryByTopic(topic.id);
  const { data: questions = [] } = useQuestionsByTopic(topic.id, childTopicIds);
  const { data: visuals = [] } = useSupabaseTopicVisuals(topic.id, topic.title, discipline.code);
  const upsertProgress = useUpsertUserProgress();

  const [activeTab, setActiveTab] = useState<ReaderTab>('summary');
  const [notes, setNotes] = useState(progress?.personal_notes ?? '');
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(
    progress?.checklist_state ?? {},
  );
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setNotes(progress?.personal_notes ?? '');
    setChecklistState(progress?.checklist_state ?? {});
  }, [progress?.id, topic.id]);

  const isReviewed = Boolean(
    progress?.is_read || progress?.status === 'reviewed' || progress?.status === 'mastered',
  );

  const handleToggleReviewed = async () => {
    const nextReviewed = !isReviewed;
    const now = new Date();
    const nextReview = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    await upsertProgress.mutateAsync({
      topic_id: topic.id,
      is_read: nextReviewed,
      status: nextReviewed ? 'reviewed' : 'in_progress',
      review_count: nextReviewed ? (progress?.review_count ?? 0) + 1 : progress?.review_count ?? 0,
      last_reviewed_at: nextReviewed ? now.toISOString() : progress?.last_reviewed_at ?? null,
      next_review_at: nextReviewed ? nextReview.toISOString() : null,
      checklist_state: checklistState,
      personal_notes: notes,
    });
  };

  const handleConfidenceChange = async (level: number) => {
    await upsertProgress.mutateAsync({
      topic_id: topic.id,
      confidence_level: level,
      status: level >= 5 ? 'mastered' : progress?.status === 'not_started' ? 'in_progress' : progress?.status ?? 'in_progress',
      checklist_state: checklistState,
      personal_notes: notes,
    });
  };

  const handleToggleChecklistItem = async (itemId: string) => {
    const nextState = { ...checklistState, [itemId]: !checklistState[itemId] };
    setChecklistState(nextState);
    await upsertProgress.mutateAsync({
      topic_id: topic.id,
      checklist_state: nextState,
      status: progress?.status === 'not_started' ? 'in_progress' : progress?.status ?? 'in_progress',
      personal_notes: notes,
    });
  };

  const handleSaveNotes = async () => {
    await upsertProgress.mutateAsync({
      topic_id: topic.id,
      personal_notes: notes,
      checklist_state: checklistState,
      status: progress?.status === 'not_started' ? 'in_progress' : progress?.status ?? 'in_progress',
    });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const totalChecklist = summary?.review_checklist?.length ?? 0;
  const completedChecklist = summary?.review_checklist
    ? summary.review_checklist.filter((c) => checklistState[c.id]).length
    : 0;

  return (
    <div className="space-y-5">
      {/* Barra superior */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-700 mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para a Ementa
        </button>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-900 text-white">
                {topic.code}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  discipline.is_high_weight
                    ? 'bg-violet-100 text-violet-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {discipline.name} • Peso {Number(discipline.weight)}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {summary?.reading_time_minutes ?? topic.estimated_minutes} min
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2 leading-snug">
              <AcronymText text={topic.title} discipline={discipline.code} />
            </h1>
            {topic.description && (
              <p className="text-sm text-slate-500 mt-1">
                <AcronymText text={topic.description} discipline={discipline.code} />
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Nível de Confiança */}
            <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
              <span className="text-[11px] font-semibold text-slate-500 mr-1">Domínio:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  title={`Nível de confiança ${star}/5`}
                  onClick={() => void handleConfidenceChange(star)}
                  className="p-0.5 hover:scale-110 transition"
                >
                  <Star
                    className={`w-4 h-4 ${
                      (progress?.confidence_level ?? 0) >= star
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Botão Marcar como Lido/Revisado */}
            <button
              type="button"
              disabled={upsertProgress.isPending}
              onClick={() => void handleToggleReviewed()}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm ${
                isReviewed
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isReviewed
                ? `Revisado (${progress?.review_count ?? 1}x)`
                : 'Marcar como Lido / Revisado'}
            </button>
          </div>
        </div>

        {/* Palavras-chave */}
        {summary && summary.keywords.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Palavras-chave:
            </span>
            {summary.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200/80 text-xs font-medium"
              >
                <AcronymText text={kw} discipline={discipline.code} />
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Abas do Módulo de Estudo Ativo */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {(
          [
            { id: 'summary', label: 'Resumo Interativo', icon: BookOpen },
            { id: 'mindmap', label: 'Mapa Mental', icon: GitBranch },
            {
              id: 'checklist',
              label: `Checklist & Notas${totalChecklist > 0 ? ` (${completedChecklist}/${totalChecklist})` : ''}`,
              icon: CheckSquare,
            },
            {
              id: 'fixation',
              label: `Questões de Fixação (${questions.length})`,
              icon: HelpCircle,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Conteúdo das abas */}
      {activeTab === 'summary' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          {loadingSummary ? (
            <div className="animate-pulse space-y-3">
              <div className="h-6 bg-slate-200 rounded w-1/3" />
              <div className="h-4 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-5/6" />
            </div>
          ) : summary ? (
            <>
              {visuals.length > 0 && <StudyVisualGallery visuals={visuals} />}
              <article className="prose-study">
                <MarkdownWithAcronyms discipline={discipline.code}>
                  {summary.content_markdown}
                </MarkdownWithAcronyms>
              </article>

              {questions.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-50/70 p-4 rounded-xl border border-blue-100">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      Pronto para fixar este conteúdo agora?
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Resolva {questions.length} questão(ões) comentada(s) alternativa por alternativa logo após a leitura.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('fixation')}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shrink-0 transition"
                  >
                    Ir para Fixação ({questions.length})
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-10">
              <BookOpen className="w-9 h-9 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-700 mt-3">
                Resumo estruturado ainda não cadastrado para este tópico
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Você já pode usar a aba <strong>Checklist &amp; Notas</strong> para escrever seu resumo ativo pessoal
                ou praticar na aba <strong>Questões de Fixação</strong>.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'mindmap' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-slate-900 text-base mb-1 flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-blue-600" />
            Mapa Mental Estruturado (Revisão Rápida)
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Estrutura hierárquica em tópicos para revisão em 2 minutos antes de simulados.
          </p>
          {summary?.mind_map_markdown ? (
            <div className="bg-slate-900 text-slate-100 rounded-xl p-5 overflow-x-auto">
              <div className="prose prose-invert prose-sm max-w-none prose-ul:my-1 prose-li:my-0.5">
                <MarkdownWithAcronyms discipline={discipline.code} tone="dark">
                  {summary.mind_map_markdown}
                </MarkdownWithAcronyms>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              Mapa mental ainda não cadastrado para este tópico.
            </div>
          )}
          {visuals.length > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-200">
              <StudyVisualGallery visuals={visuals} compact />
            </div>
          )}
        </div>
      )}

      {activeTab === 'checklist' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-600" />
              Checklist de Revisão Ativa
            </h2>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Marque os pontos que você já consegue explicar sem consultar o material.
            </p>
            {summary && summary.review_checklist.length > 0 ? (
              <div className="space-y-2.5">
                {summary.review_checklist.map((item) => {
                  const checked = Boolean(checklistState[item.id]);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                        checked
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : 'bg-slate-50/60 border-slate-200 hover:border-blue-300 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => void handleToggleChecklistItem(item.id)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className={`text-sm leading-snug ${checked ? 'line-through opacity-80' : ''}`}>
                        <AcronymText text={item.label} discipline={discipline.code} />
                      </span>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                Este tópico ainda não possui itens de checklist pré-definidos.
              </div>
            )}
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <StickyNote className="w-5 h-5 text-amber-500" />
                  Anotações Pessoais (Markdown)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Salvas de forma privada na sua conta Supabase (RLS).
                </p>
              </div>
              <button
                type="button"
                disabled={upsertProgress.isPending}
                onClick={() => void handleSaveNotes()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
              >
                <Save className="w-3.5 h-3.5" />
                {savedFeedback ? 'Salvo!' : 'Salvar Notas'}
              </button>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={10}
              placeholder="Escreva mnemônicos, pegadinhas de banca, artigos de lei ou resumos com suas próprias palavras..."
              className="flex-1 w-full rounded-xl border border-slate-300 p-3.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
          </div>
        </div>
      )}

      {activeTab === 'fixation' && (
        <FixationQuiz questions={questions} context="fixation" discipline={discipline.code} />
      )}
    </div>
  );
}
