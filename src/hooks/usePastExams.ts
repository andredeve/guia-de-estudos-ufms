import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { loadPastExamData } from '../data/pastExams';
import type { OptionKey } from '../types/database';
import type { PastExamId } from '../types/pastExams';

export type PastExamRunMode = 'study' | 'simulation';

export interface PastExamRunState {
  answers: Record<string, OptionKey>;
  submitted: Record<string, boolean>; // usado no modo study (questão por questão)
  flagged: Record<string, boolean>;
  elapsedSeconds: number;
  finished: boolean; // usado no modo simulation
  finishedAt: string | null;
}

const EMPTY_RUN: PastExamRunState = {
  answers: {},
  submitted: {},
  flagged: {},
  elapsedSeconds: 0,
  finished: false,
  finishedAt: null,
};

type StoredExamsMap = Record<string, PastExamRunState>;

function storageKey(userId: string) {
  return `ufms_503_past_exams_state_${userId}`;
}

function runKey(examId: PastExamId, mode: PastExamRunMode) {
  return `${examId}::${mode}`;
}

function readAll(userId: string): StoredExamsMap {
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return {};
    return JSON.parse(raw) as StoredExamsMap;
  } catch {
    return {};
  }
}

function writeAll(userId: string, map: StoredExamsMap) {
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(map));
  } catch {
    // ignora quota excedida
  }
}

export function usePastExamData(examId: PastExamId | null) {
  return useQuery({
    queryKey: ['past_exam_data', examId],
    enabled: Boolean(examId),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    queryFn: async () => {
      if (!examId) return null;
      return loadPastExamData(examId);
    },
  });
}

export function usePastExamRunState(examId: PastExamId, mode: PastExamRunMode) {
  const { user } = useAuth();
  const userId = user?.id ?? 'anonymous';
  const key = runKey(examId, mode);

  const [state, setState] = useState<PastExamRunState>(() => readAll(userId)[key] ?? EMPTY_RUN);

  useEffect(() => {
    setState(readAll(userId)[key] ?? EMPTY_RUN);
  }, [userId, key]);

  const update = useCallback(
    (updater: (prev: PastExamRunState) => PastExamRunState) => {
      setState((prev) => {
        const next = updater(prev);
        const all = readAll(userId);
        all[key] = next;
        writeAll(userId, all);
        return next;
      });
    },
    [userId, key],
  );

  const selectOption = useCallback(
    (questionId: string, option: OptionKey) => {
      update((prev) => {
        if (mode === 'study' && prev.submitted[questionId]) return prev;
        if (mode === 'simulation' && prev.finished) return prev;
        return {
          ...prev,
          answers: { ...prev.answers, [questionId]: option },
        };
      });
    },
    [mode, update],
  );

  const submitQuestion = useCallback(
    (questionId: string) => {
      update((prev) => ({
        ...prev,
        submitted: { ...prev.submitted, [questionId]: true },
      }));
    },
    [update],
  );

  const toggleFlag = useCallback(
    (questionId: string) => {
      update((prev) => ({
        ...prev,
        flagged: { ...prev.flagged, [questionId]: !prev.flagged[questionId] },
      }));
    },
    [update],
  );

  const setElapsedSeconds = useCallback(
    (seconds: number) => {
      update((prev) => ({ ...prev, elapsedSeconds: seconds }));
    },
    [update],
  );

  const finishSimulation = useCallback(
    (elapsed: number) => {
      update((prev) => ({
        ...prev,
        elapsedSeconds: elapsed,
        finished: true,
        finishedAt: new Date().toISOString(),
      }));
    },
    [update],
  );

  const resetRun = useCallback(() => {
    update(() => ({ ...EMPTY_RUN }));
  }, [update]);

  return {
    state,
    selectOption,
    submitQuestion,
    toggleFlag,
    setElapsedSeconds,
    finishSimulation,
    resetRun,
  };
}

export function readPastExamsSummary(userId?: string): Record<
  PastExamId,
  {
    studyAnswered: number;
    simAnswered: number;
    simFinished: boolean;
  }
> {
  const all = userId ? readAll(userId) : {};
  const summarize = (id: PastExamId) => {
    const st = all[runKey(id, 'study')];
    const sm = all[runKey(id, 'simulation')];
    return {
      studyAnswered: st ? Object.values(st.submitted ?? {}).filter(Boolean).length : 0,
      simAnswered: sm ? Object.keys(sm.answers ?? {}).length : 0,
      simFinished: Boolean(sm?.finished),
    };
  };
  return {
    'ufms-2022-gps': summarize('ufms-2022-gps'),
    'ufgd-2025-infra': summarize('ufgd-2025-infra'),
  };
}
