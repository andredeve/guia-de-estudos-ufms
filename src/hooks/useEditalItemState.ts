import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { loadEditalItemContent } from '../data/editalContent';
import type { OptionKey } from '../types/database';

export interface EditalItemInteractiveState {
  reviewChecklist: Record<string, boolean>;
  knownFlashcards: Record<string, boolean>;
  answers: Record<string, OptionKey>;
  submitted: Record<string, boolean>;
}

const EMPTY_STATE: EditalItemInteractiveState = {
  reviewChecklist: {},
  knownFlashcards: {},
  answers: {},
  submitted: {},
};

type AllInteractiveStateMap = Record<string, EditalItemInteractiveState>;

function storageKey(userId: string) {
  return `ufms_503_edital_study_state_${userId}`;
}

function readAllState(userId: string): AllInteractiveStateMap {
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return {};
    return JSON.parse(raw) as AllInteractiveStateMap;
  } catch {
    return {};
  }
}

function writeAllState(userId: string, map: AllInteractiveStateMap) {
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(map));
  } catch {
    // ignora quota excedida
  }
}

export function useEditalItemContent(itemId: string | null) {
  return useQuery({
    queryKey: ['edital_item_content', itemId],
    enabled: Boolean(itemId),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    queryFn: async () => {
      if (!itemId) return null;
      return loadEditalItemContent(itemId);
    },
  });
}

export function useEditalItemInteractiveState(itemId: string) {
  const { user } = useAuth();
  const userId = user?.id ?? 'anonymous';

  const [state, setState] = useState<EditalItemInteractiveState>(() => {
    const all = readAllState(userId);
    return all[itemId] ?? EMPTY_STATE;
  });

  useEffect(() => {
    const all = readAllState(userId);
    setState(all[itemId] ?? EMPTY_STATE);
  }, [userId, itemId]);

  const updateState = useCallback(
    (updater: (prev: EditalItemInteractiveState) => EditalItemInteractiveState) => {
      setState((prev) => {
        const next = updater(prev);
        const all = readAllState(userId);
        all[itemId] = next;
        writeAllState(userId, all);
        return next;
      });
    },
    [userId, itemId],
  );

  const toggleReviewCheck = useCallback(
    (checkId: string) => {
      updateState((prev) => ({
        ...prev,
        reviewChecklist: {
          ...prev.reviewChecklist,
          [checkId]: !prev.reviewChecklist[checkId],
        },
      }));
    },
    [updateState],
  );

  const toggleFlashcardKnown = useCallback(
    (cardId: string) => {
      updateState((prev) => ({
        ...prev,
        knownFlashcards: {
          ...prev.knownFlashcards,
          [cardId]: !prev.knownFlashcards[cardId],
        },
      }));
    },
    [updateState],
  );

  const selectAnswer = useCallback(
    (questionId: string, option: OptionKey) => {
      updateState((prev) => {
        if (prev.submitted[questionId]) return prev;
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: option },
        };
      });
    },
    [updateState],
  );

  const submitAnswer = useCallback(
    (questionId: string) => {
      updateState((prev) => ({
        ...prev,
        submitted: { ...prev.submitted, [questionId]: true },
      }));
    },
    [updateState],
  );

  const resetQuiz = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      answers: {},
      submitted: {},
    }));
  }, [updateState]);

  return {
    state,
    toggleReviewCheck,
    toggleFlashcardKnown,
    selectAnswer,
    submitAnswer,
    resetQuiz,
  };
}

/** Lê o resumo de acertos/respostas já feitos no localStorage para exibir badges discretas na lista */
export function readEditalQuizSummary(userId?: string): Record<string, { answered: number }> {
  if (!userId) return {};
  const all = readAllState(userId);
  const summary: Record<string, { answered: number }> = {};
  for (const [id, st] of Object.entries(all)) {
    const answered = Object.values(st.submitted ?? {}).filter(Boolean).length;
    if (answered > 0) summary[id] = { answered };
  }
  return summary;
}
