import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  RefreshCw,
  Save,
  Sparkles,
} from 'lucide-react';
import { useDisciplines } from '../../hooks/useStudyData';
import { useErrorNotebook, useUpdateErrorNote } from '../../hooks/useSimulations';
import { ERROR_REASON_LABELS, formatDateBR } from '../../lib/scoring';
import type { ErrorNotebookEntry, ErrorReason } from '../../types/database';
import { FixationQuiz } from '../study/FixationQuiz';
import { AcronymText } from '../common/AcronymText';

export function ErrorNotebookView() {
  const { data: entries = [], isLoading } = useErrorNotebook();
  const { data: disciplines = [] } = useDisciplines();
  const updateNote = useUpdateErrorNote();

  const [filter, setFilter] = useState<'due' | 'active' | 'resolved'>('active');
  const [practiceEntry, setPracticeEntry] = useState<ErrorNotebookEntry | null>(null);
  const [draftReasons, setDraftReasons] = useState<Record<string, ErrorReason | ''>>({});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [savedId, setSavedId] = useState<string | null>(null);

  const disciplineMap = useMemo(
    () => new Map(disciplines.map((d) => [d.id, d])),
    [disciplines],
  );

  const now = new Date();
  const activeEntries = entries.filter((e) => e.status === 'active');
  const dueEntries = activeEntries.filter((e) => new Date(e.next_review_at) <= now);
  const resolvedEntries = entries.filter((e) => e.status === 'resolved');

  const visibleEntries =
    filter === 'due' ? dueEntries : filter === 'active' ? activeEntries : resolvedEntries;

  const handleSaveReflection = async (entry: ErrorNotebookEntry) => {
    const reasonVal = draftReasons[entry.id] ?? entry.error_reason ?? '';
    const noteVal = draftNotes[entry.id] ?? entry.reflection_note ?? '';
    await updateNote.mutateAsync({
      id: entry.id,
      error_reason: reasonVal ? (reasonVal as ErrorReason) : null,
      reflection_note: noteVal,
    });
    setSavedId(entry.id);
    setTimeout(() => setSavedId(null), 1800);
  };

  if (practiceEntry?.question) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Revisão Espaçada — Caderno de Erros
            </h2>
            <p className="text-xs text-slate-500">
              Acerte 3 vezes em revisões consecutivas para marcar esta questão como dominada (resolvida).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPracticeEntry(null)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Voltar ao Caderno
          </button>
        </div>
        <FixationQuiz
          questions={[practiceEntry.question]}
          context="error_review"
          discipline={disciplineMap.get(practiceEntry.question.discipline_id)?.code}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Caderno de Erros &amp; Repetição Espaçada
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Toda questão errada em fixações ou simulados entra aqui automaticamente com ciclo 1d → 3d → 7d → Resolvida.
        </p>
      </div>

      {/* Filtros de abas */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'due', label: `Vencidas Hoje (${dueEntries.length})` },
            { id: 'active', label: `Ativas (${activeEntries.length})` },
            { id: 'resolved', label: `Dominadas / Resolvidas (${resolvedEntries.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              filter === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="h-40 bg-slate-200 rounded-2xl animate-pulse" />
      ) : visibleEntries.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <Sparkles className="w-8 h-8 text-emerald-500 mx-auto" />
          <h3 className="font-bold text-slate-800 mt-3">
            {filter === 'due'
              ? 'Nenhuma revisão vencida para hoje!'
              : filter === 'active'
                ? 'Seu Caderno de Erros está limpo!'
                : 'Nenhuma questão marcada como resolvida ainda.'}
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Conforme você responder questões de fixação e simulados, qualquer erro será automaticamente
            agendado aqui para revisão espaçada.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleEntries.map((entry) => {
            const q = entry.question;
            const disc = q ? disciplineMap.get(q.discipline_id) : undefined;
            const isDue = entry.status === 'active' && new Date(entry.next_review_at) <= now;
            const reasonVal = draftReasons[entry.id] ?? entry.error_reason ?? '';
            const noteVal = draftNotes[entry.id] ?? entry.reflection_note ?? '';

            return (
              <div
                key={entry.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {disc && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          disc.is_high_weight
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {disc.name} • Peso {Number(disc.weight)}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700">
                      <AlertTriangle className="w-3 h-3" />
                      Errou {entry.times_wrong}x
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      Sequência: {entry.streak_correct}/3
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        isDue ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <CalendarClock className="w-3 h-3" />
                      Próx. revisão: {formatDateBR(entry.next_review_at)}
                    </span>
                  </div>

                  {q && (
                    <button
                      type="button"
                      onClick={() => setPracticeEntry(entry)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refazer Questão
                    </button>
                  )}
                </div>

                {q && (
                  <p className="text-sm text-slate-800 font-medium line-clamp-3 leading-relaxed">
                    <AcronymText text={q.statement} discipline={disc?.code} />
                  </p>
                )}

                {/* Diagnóstico do erro + reflexão */}
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <div className="md:col-span-4">
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Causa Raiz do Erro
                    </label>
                    <select
                      value={reasonVal}
                      onChange={(e) =>
                        setDraftReasons((prev) => ({
                          ...prev,
                          [entry.id]: e.target.value as ErrorReason | '',
                        }))
                      }
                      className="w-full text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white"
                    >
                      <option value="">Classificar motivo...</option>
                      {(Object.keys(ERROR_REASON_LABELS) as ErrorReason[]).map((k) => (
                        <option key={k} value={k}>
                          {ERROR_REASON_LABELS[k]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-6">
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      O que não posso esquecer na prova?
                    </label>
                    <input
                      type="text"
                      value={noteVal}
                      onChange={(e) =>
                        setDraftNotes((prev) => ({ ...prev, [entry.id]: e.target.value }))
                      }
                      placeholder="Ex.: Na IN 94/2022, DOD vem antes do ETP e é feito pela Área Requisitante..."
                      className="w-full text-xs border border-slate-300 rounded-xl px-3 py-2"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="button"
                      disabled={updateNote.isPending}
                      onClick={() => void handleSaveReflection(entry)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                    >
                      <Save className="w-3.5 h-3.5" />
                      {savedId === entry.id ? 'Salvo!' : 'Salvar'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
