import { useEffect, useMemo, useState } from 'react';
import { AcronymText } from '../common/AcronymText';
import { MarkdownWithAcronyms } from '../common/MarkdownWithAcronyms';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  GitBranch,
  HelpCircle,
  Layers,
  PlayCircle,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  StickyNote,
  Trophy,
  XCircle,
} from 'lucide-react';
import type {
  EditalChecklistItem,
  EditalDisciplineSection,
} from '../../data/ufmsEditalChecklist';
import type { EditalChecklistProgress } from '../../hooks/useEditalChecklist';
import {
  useEditalItemContent,
  useEditalItemInteractiveState,
} from '../../hooks/useEditalItemState';
import { useRecordAttempt } from '../../hooks/useSimulations';
import { useAllQuestions } from '../../hooks/useStudyData';
import {
  useVideoLessonsProgress,
  useVideoMediaManifest,
} from '../../hooks/useVideoLessonState';
import { getEditalQuestionUuid } from '../../lib/editalUuids';
import { DIFFICULTY_LABELS } from '../../lib/scoring';
import type { EditalStudyTab } from '../../types/editalContent';
import { AiVideoLessonPlayer } from '../videos/AiVideoLessonPlayer';
import { useEditalItemVisuals } from '../../hooks/useStudyVisuals';
import { StudyVisualGallery } from '../study/StudyVisualGallery';

interface EditalItemStudyViewProps {
  item: EditalChecklistItem;
  section: EditalDisciplineSection;
  initialTab: EditalStudyTab;
  progress: EditalChecklistProgress;
  itemIndex: number;
  totalItems: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onBack: () => void;
  onToggleStage: (field: 'theory_done' | 'review_done' | 'questions_done', value?: boolean) => void;
  onSaveNote: (note: string) => void;
}

export function EditalItemStudyView({
  item,
  section,
  initialTab,
  progress,
  itemIndex,
  totalItems,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onBack,
  onToggleStage,
  onSaveNote,
}: EditalItemStudyViewProps) {
  const { data: content, isLoading, isError } = useEditalItemContent(item.id);
  const { data: visuals = [] } = useEditalItemVisuals(item.id);
  const {
    state,
    toggleReviewCheck,
    toggleFlashcardKnown,
    selectAnswer,
    submitAnswer,
    resetQuiz,
  } = useEditalItemInteractiveState(item.id);

  // Sincroniza tentativas com o Supabase automaticamente caso `seed_edital_completo.sql` já tenha sido aplicado
  const { data: dbQuestions = [] } = useAllQuestions();
  const dbQuestionIdSet = useMemo(() => new Set(dbQuestions.map((q) => q.id)), [dbQuestions]);
  const recordAttempt = useRecordAttempt();
  const {
    prefs: videoPrefs,
    getLessonProgress,
    updateLessonProgress,
    toggleWatched,
    setCustomVideoUrl,
    updatePrefs: updateVideoPrefs,
  } = useVideoLessonsProgress();
  const { data: videoManifest = {} } = useVideoMediaManifest();
  const videoProgress = getLessonProgress(item.id);

  const [activeTab, setActiveTab] = useState<EditalStudyTab>(initialTab);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(progress.notes ?? '');
  const [noteSaved, setNoteSaved] = useState(false);
  const [syncedToSupabaseMap, setSyncedToSupabaseMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, item.id]);

  useEffect(() => {
    setQuestionIndex(0);
    setFlashcardIndex(0);
    setFlashcardFlipped(false);
    setNoteDraft(progress.notes ?? '');
    setNoteSaved(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [item.id]);

  useEffect(() => {
    setNoteDraft(progress.notes ?? '');
  }, [progress.notes]);

  const handleSaveNotes = () => {
    onSaveNote(noteDraft);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const questions = content?.questions ?? [];
  const currentQuestion = questions[Math.min(questionIndex, Math.max(0, questions.length - 1))];
  const answeredCount = questions.filter((q) => Boolean(state.submitted[q.id])).length;
  const correctCount = questions.filter(
    (q) => state.submitted[q.id] && state.answers[q.id] === q.correct_option,
  ).length;
  const allQuestionsAnswered = questions.length > 0 && answeredCount === questions.length;
  const quizPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const flashcards = content?.review.flashcards ?? [];
  const currentCard = flashcards[Math.min(flashcardIndex, Math.max(0, flashcards.length - 1))];
  const knownCardsCount = flashcards.filter((c) => Boolean(state.knownFlashcards[c.id])).length;

  const checklistItems = content?.review.checklist ?? [];
  const checkedCount = checklistItems.filter((c) => Boolean(state.reviewChecklist[c.id])).length;

  const handleConfirmQuestion = async () => {
    if (!currentQuestion) return;
    const selected = state.answers[currentQuestion.id];
    if (!selected || state.submitted[currentQuestion.id]) return;

    submitAnswer(currentQuestion.id);

    const deterministicUuid = getEditalQuestionUuid(item.id, questionIndex + 1);
    if (dbQuestionIdSet.has(deterministicUuid)) {
      try {
        await recordAttempt.mutateAsync({
          question_id: deterministicUuid,
          selected_option: selected,
          context: 'fixation',
        });
        setSyncedToSupabaseMap((prev) => ({ ...prev, [currentQuestion.id]: true }));
      } catch {
        // Estado local já foi persistido com segurança
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Navegação superior */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao Checklist do Edital
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Tópico {itemIndex + 1} de {totalItems}
          </span>
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white disabled:opacity-40 transition"
          >
            Próximo
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cabeçalho do Tópico */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: section.colorHex }}
              >
                {section.code} • Peso {section.weight}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                <AcronymText text={item.groupTitle} discipline={section.code} />
              </span>
              {content && (
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  {content.readingTimeMinutes} min
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2.5 leading-snug">
              <AcronymText text={item.title} discipline={section.code} />
            </h1>

            <div className="flex flex-wrap items-center gap-3 mt-2">
              {item.officialUrl && (
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Abrir ato oficial UFMS
                </a>
              )}
              <button
                type="button"
                onClick={() => setNotesOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800"
              >
                <StickyNote className="w-3.5 h-3.5" />
                {progress.notes?.trim() ? 'Editar anotação pessoal' : 'Adicionar anotação pessoal'}
              </button>
            </div>
          </div>

          {/* Controles rápidos de conclusão das 3 etapas */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleStage('theory_done')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition ${
                progress.theory_done
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${progress.theory_done ? 'opacity-100' : 'opacity-30'}`} />
              Teoria
            </button>
            <button
              type="button"
              onClick={() => onToggleStage('review_done')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition ${
                progress.review_done
                  ? 'bg-violet-600 border-violet-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-violet-400'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${progress.review_done ? 'opacity-100' : 'opacity-30'}`} />
              Revisão
            </button>
            <button
              type="button"
              onClick={() => onToggleStage('questions_done')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition ${
                progress.questions_done
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-400'
              }`}
            >
              <Check
                className={`w-3.5 h-3.5 ${progress.questions_done ? 'opacity-100' : 'opacity-30'}`}
              />
              Questões
            </button>
          </div>
        </div>

        {/* Editor de nota pessoal */}
        {notesOpen && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
            <textarea
              rows={2}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Escreva mnemônicos, artigos-chave, pegadinhas ou observações deste tópico..."
              className="flex-1 text-xs border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={handleSaveNotes}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0 self-start sm:self-stretch"
            >
              <Save className="w-3.5 h-3.5" />
              {noteSaved ? 'Salvo!' : 'Salvar Nota'}
            </button>
          </div>
        )}

        {/* Palavras-chave */}
        {content && content.keywords.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Palavras-chave:
            </span>
            {content.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200/80 text-xs font-medium"
              >
                <AcronymText text={kw} discipline={section.code} />
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Abas: Teoria | Videoaula | Revisão | Questões */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('theory')}
          className={`inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'theory'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>Teoria</span>
          {progress.theory_done && (
            <CheckCircle2
              className={`w-3.5 h-3.5 shrink-0 ${
                activeTab === 'theory' ? 'text-blue-100' : 'text-blue-600'
              }`}
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('video')}
          className={`inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'video'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
          }`}
        >
          <PlayCircle className="w-4 h-4 shrink-0" />
          <span>Videoaula IA</span>
          {videoProgress.watched && (
            <CheckCircle2
              className={`w-3.5 h-3.5 shrink-0 ${
                activeTab === 'video' ? 'text-indigo-100' : 'text-emerald-600'
              }`}
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('review')}
          className={`inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'review'
              ? 'bg-violet-600 text-white shadow-sm'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-violet-300 hover:bg-violet-50/40'
          }`}
        >
          <RefreshCw className="w-4 h-4 shrink-0" />
          <span>Revisão</span>
          {progress.review_done && (
            <CheckCircle2
              className={`w-3.5 h-3.5 shrink-0 ${
                activeTab === 'review' ? 'text-violet-100' : 'text-violet-600'
              }`}
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('questions')}
          className={`inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'questions'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40'
          }`}
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          <span>Questões ({questions.length || 3})</span>
          {progress.questions_done && (
            <CheckCircle2
              className={`w-3.5 h-3.5 shrink-0 ${
                activeTab === 'questions' ? 'text-emerald-100' : 'text-emerald-600'
              }`}
            />
          )}
        </button>
      </div>

      {/* Loading / Erro */}
      {isLoading && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm animate-pulse space-y-4">
          <div className="h-7 bg-slate-200 rounded w-1/2" />
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-5/6" />
          <div className="h-32 bg-slate-100 rounded-xl" />
          <div className="h-4 bg-slate-200 rounded w-4/5" />
        </div>
      )}

      {!isLoading && (isError || !content) && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
          <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
          <h3 className="text-sm font-bold text-rose-900 mt-2">
            Não foi possível carregar o conteúdo deste item.
          </h3>
          <p className="text-xs text-rose-700 mt-1">
            Recarregue a página ou tente selecionar o tópico novamente.
          </p>
        </div>
      )}

      {/* ==================== ABA 1: TEORIA ==================== */}
      {!isLoading && content && activeTab === 'theory' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          {visuals.length > 0 && <StudyVisualGallery visuals={visuals} />}
          <article className="prose-study overflow-x-auto">
            <MarkdownWithAcronyms discipline={section.code}>
              {content.theoryMarkdown}
            </MarkdownWithAcronyms>
          </article>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-blue-50/70 p-4 rounded-xl border border-blue-100">
            <div>
              <div className="font-bold text-slate-900 text-sm">
                {progress.theory_done
                  ? 'Teoria marcada como concluída!'
                  : 'Concluiu a leitura desta teoria?'}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Registre seu progresso no checklist e avance para os flashcards e mapa mental.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleStage('theory_done', !progress.theory_done)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  progress.theory_done
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-white border border-blue-300 text-blue-800 hover:bg-blue-100/60'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {progress.theory_done ? 'Teoria Concluída' : 'Marcar Teoria'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!progress.theory_done) onToggleStage('theory_done', true);
                  setActiveTab('review');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition"
              >
                Ir para Revisão
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ABA 1B: VIDEOAULA IA ==================== */}
      {!isLoading && content && activeTab === 'video' && (
        <AiVideoLessonPlayer
          item={item}
          section={section}
          content={content}
          progress={videoProgress}
          prefs={videoPrefs}
          manifestEntry={videoManifest[item.id]}
          hasPrevLesson={hasPrev}
          hasNextLesson={hasNext}
          theoryDone={progress.theory_done}
          onPrevLesson={onPrev}
          onNextLesson={onNext}
          onUpdateProgress={(patch) => updateLessonProgress(item.id, patch)}
          onToggleWatched={(val) => toggleWatched(item.id, val)}
          onSetCustomVideoUrl={(url) => setCustomVideoUrl(item.id, url)}
          onUpdatePrefs={updateVideoPrefs}
          onMarkTheoryDone={() => onToggleStage('theory_done', true)}
          onOpenStudyTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* ==================== ABA 2: REVISÃO ==================== */}
      {!isLoading && content && activeTab === 'review' && (
        <div className="space-y-5">
          {/* Resumo em 1 Minuto */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-600" />
              Resumo Relâmpago (Em 1 Minuto)
            </h2>
            <ul className="mt-3 space-y-2">
              {content.review.summaryBullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-violet-50/50 border border-violet-100 rounded-xl px-3.5 py-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-violet-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="prose prose-sm max-w-none prose-p:my-0 prose-strong:text-slate-900">
                    <MarkdownWithAcronyms discipline={section.code}>{bullet}</MarkdownWithAcronyms>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Flashcards Interativos */}
          {flashcards.length > 0 && currentCard && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <Layers className="w-5 h-5 text-indigo-600" />
                    Flashcards de Memorização Ativa
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Clique no card para revelar a resposta e marque os que você já domina.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {knownCardsCount}/{flashcards.length} dominado(s)
                </span>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setFlashcardFlipped((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlashcardFlipped((v) => !v);
                  }
                }}
                className={`min-h-[168px] rounded-2xl border-2 p-6 flex flex-col justify-between cursor-pointer select-none transition ${
                  flashcardFlipped
                    ? 'bg-gradient-to-br from-indigo-50 to-violet-50 border-indigo-400'
                    : 'bg-gradient-to-br from-slate-900 to-slate-800 border-slate-800 text-white'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                  <span className={flashcardFlipped ? 'text-indigo-700' : 'text-indigo-300'}>
                    {flashcardFlipped ? 'Verso • Resposta' : 'Frente • Pergunta'} — Card{' '}
                    {flashcardIndex + 1}/{flashcards.length}
                  </span>
                  {state.knownFlashcards[currentCard.id] && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 border border-emerald-400/40">
                      <Check className="w-3 h-3" />
                      Dominado
                    </span>
                  )}
                </div>

                <div
                  className={`my-4 text-base sm:text-lg font-semibold leading-relaxed ${
                    flashcardFlipped ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  <AcronymText
                    text={flashcardFlipped ? currentCard.back : currentCard.front}
                    discipline={section.code}
                    tone={flashcardFlipped ? 'light' : 'dark'}
                  />
                </div>

                <div
                  className={`text-[11px] font-medium ${
                    flashcardFlipped ? 'text-indigo-700' : 'text-slate-400'
                  }`}
                >
                  {flashcardFlipped
                    ? 'Clique para voltar à pergunta'
                    : 'Clique para virar e conferir a resposta'}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={flashcardIndex === 0}
                    onClick={() => {
                      setFlashcardIndex((i) => Math.max(0, i - 1));
                      setFlashcardFlipped(false);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                  </button>
                  <button
                    type="button"
                    disabled={flashcardIndex >= flashcards.length - 1}
                    onClick={() => {
                      setFlashcardIndex((i) => Math.min(flashcards.length - 1, i + 1));
                      setFlashcardFlipped(false);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    Próximo
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFlashcardKnown(currentCard.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                    state.knownFlashcards[currentCard.id]
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {state.knownFlashcards[currentCard.id] ? 'Já domino ✓' : 'Marcar como dominado'}
                </button>
              </div>
            </div>
          )}

          {/* Esquema Visual na Revisão */}
          {visuals.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
              <StudyVisualGallery visuals={visuals} compact />
            </div>
          )}

          {/* Mapa Mental + Pegadinhas + Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
              <h2 className="font-bold text-slate-900 text-base mb-1 flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-blue-600" />
                Mapa Mental Estruturado
              </h2>
              <p className="text-xs text-slate-500 mb-3">
                Visão hierárquica para revisar em segundos antes da prova.
              </p>
              <div className="bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5 overflow-x-auto">
                <div className="prose prose-invert prose-sm max-w-none prose-ul:my-1 prose-li:my-0.5">
                  <MarkdownWithAcronyms discipline={section.code} tone="dark">
                    {content.review.mindMapMarkdown}
                  </MarkdownWithAcronyms>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              {/* Pegadinhas */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 shadow-sm">
                <h2 className="font-bold text-amber-950 text-sm flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  Pegadinhas Clássicas de Banca
                </h2>
                <ul className="space-y-2.5">
                  {content.review.examTraps.map((trap, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-amber-950 leading-relaxed bg-white/80 border border-amber-200/80 rounded-xl p-3"
                    >
                      <div className="prose prose-xs max-w-none prose-p:my-0 prose-strong:text-amber-950">
                        <MarkdownWithAcronyms discipline={section.code}>{trap}</MarkdownWithAcronyms>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Checklist Ativo */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                    Checklist de Revisão Ativa
                  </h2>
                  <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                    {checkedCount}/{checklistItems.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {checklistItems.map((chk) => {
                    const checked = Boolean(state.reviewChecklist[chk.id]);
                    return (
                      <label
                        key={chk.id}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                          checked
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                            : 'bg-slate-50/60 border-slate-200 hover:border-violet-300 text-slate-800'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleReviewCheck(chk.id)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span
                          className={`text-xs leading-snug ${checked ? 'line-through opacity-80' : ''}`}
                        >
                          <AcronymText text={chk.label} discipline={section.code} />
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* CTA Conclusão da Revisão */}
          <div className="bg-violet-50/80 border border-violet-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="font-bold text-slate-900 text-sm">
                {progress.review_done
                  ? 'Revisão marcada como concluída!'
                  : 'Fechou a revisão rápida deste item?'}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Agora teste a retenção resolvendo as {questions.length} questões comentadas estilo
                FAPEC/UFMS.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleStage('review_done', !progress.review_done)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  progress.review_done
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-white border border-violet-300 text-violet-800 hover:bg-violet-100/60'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {progress.review_done ? 'Revisão Concluída' : 'Marcar Revisão'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!progress.review_done) onToggleStage('review_done', true);
                  setActiveTab('questions');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-semibold transition"
              >
                Praticar Questões ({questions.length})
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ABA 3: QUESTÕES ==================== */}
      {!isLoading && content && activeTab === 'questions' && currentQuestion && (
        <div className="space-y-4">
          {/* Barra superior da bateria */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-1 mr-1">
                {questions.map((q, idx) => {
                  const isSub = Boolean(state.submitted[q.id]);
                  const isOk = isSub && state.answers[q.id] === q.correct_option;
                  const isCurr = idx === questionIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQuestionIndex(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold border transition ${
                        isSub
                          ? isOk
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-rose-600 border-rose-600 text-white'
                          : isCurr
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                      } ${isCurr ? 'ring-2 ring-offset-1 ring-slate-400' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <span
                className={`px-2 py-0.5 rounded-full border ${
                  DIFFICULTY_LABELS[currentQuestion.difficulty].className
                }`}
              >
                {DIFFICULTY_LABELS[currentQuestion.difficulty].label}
              </span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="text-slate-500 hidden sm:inline">{currentQuestion.source}</span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-slate-600 tabular-nums">
                Placar: <strong className="text-emerald-700">{correctCount}</strong>/{answeredCount}
                {answeredCount > 0 && ` (${quizPct}%)`}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    resetQuiz();
                    setQuestionIndex(0);
                  }}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Refazer
                </button>
              )}
            </div>
          </div>

          {/* Card da Questão */}
          {(() => {
            const selected = state.answers[currentQuestion.id] ?? null;
            const isAnswered = Boolean(state.submitted[currentQuestion.id]);
            const isCorrect = selected === currentQuestion.correct_option;
            const wasSynced = Boolean(syncedToSupabaseMap[currentQuestion.id]);

            return (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Questão {questionIndex + 1} de {questions.length}
                </div>
                <div className="prose prose-sm max-w-none text-slate-800 font-medium leading-relaxed prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-slate-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-slate-700">
                  <MarkdownWithAcronyms discipline={section.code}>
                    {currentQuestion.statement}
                  </MarkdownWithAcronyms>
                </div>

                {/* Alternativas A–E */}
                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selected === opt.key;
                    const isRightOption = opt.key === currentQuestion.correct_option;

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
                        onClick={() => selectAnswer(currentQuestion.id, opt.key)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && !isAnswered) {
                            e.preventDefault();
                            selectAnswer(currentQuestion.id, opt.key);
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
                              <AcronymText text={opt.text} discipline={section.code} />
                            </p>
                            {isAnswered && (
                              <div
                                className={`mt-2 text-xs leading-relaxed pt-2 border-t ${
                                  isRightOption
                                    ? 'border-emerald-200 text-emerald-900'
                                    : 'border-slate-200 text-slate-600'
                                }`}
                              >
                                <strong
                                  className={isRightOption ? 'text-emerald-700' : 'text-rose-700'}
                                >
                                  {isRightOption
                                    ? 'Justificativa (Correta): '
                                    : 'Por que está incorreta: '}
                                </strong>
                                <AcronymText text={opt.explanation} discipline={section.code} />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Botão Confirmar / Gabarito Comentado */}
                {!isAnswered ? (
                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      disabled={!selected}
                      onClick={() => void handleConfirmQuestion()}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-semibold transition shadow-sm"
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
                            : `Você marcou ${selected}, mas o gabarito é ${currentQuestion.correct_option}.`}
                        </div>
                        {!isCorrect && wasSynced && (
                          <div className="text-xs mt-1 text-rose-800">
                            Adicionada automaticamente ao seu <strong>Caderno de Erros</strong> no
                            Supabase.
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-sm text-slate-800">
                      <div className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1">
                        Comentário Estratégico da Prova
                      </div>
                      <p className="leading-relaxed">
                        <AcronymText
                          text={currentQuestion.general_commentary}
                          discipline={section.code}
                        />
                      </p>
                      {currentQuestion.legal_or_normative_ref && (
                        <p className="text-xs text-blue-700 font-semibold mt-2">
                          Fundamento / Referência:{' '}
                          <AcronymText
                            text={currentQuestion.legal_or_normative_ref}
                            discipline={section.code}
                          />
                        </p>
                      )}
                      {currentQuestion.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {currentQuestion.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-white border border-blue-200 text-[11px] font-medium text-blue-800"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Navegação entre questões */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={questionIndex === 0}
                    onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Questão anterior
                  </button>
                  <button
                    type="button"
                    disabled={questionIndex >= questions.length - 1}
                    onClick={() => setQuestionIndex((i) => Math.min(questions.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    Próxima questão
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Resumo final ao responder todas as questões */}
          {allQuestionsAnswered && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <Trophy className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-emerald-950 text-sm">
                    Bateria concluída: {correctCount}/{questions.length} acertos ({quizPct}%)
                  </div>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    {quizPct >= 67
                      ? 'Ótimo desempenho! Marque a etapa de Questões como concluída e siga para o próximo tópico.'
                      : 'Vale reler as pegadinhas na aba Revisão e refazer a bateria para consolidar o conteúdo.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleStage('questions_done', !progress.questions_done)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    progress.questions_done
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {progress.questions_done ? 'Questões Concluídas ✓' : 'Marcar Questões Concluídas'}
                </button>
                {hasNext && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!progress.questions_done) onToggleStage('questions_done', true);
                      onNext();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition"
                  >
                    Próximo tópico
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
