import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { studyKeys } from './useStudyData';
import type {
  ErrorNotebookEntry,
  ErrorReason,
  OptionKey,
  Simulation,
  SimulationMode,
  UserQuestionAttempt,
} from '../types/database';

export const simulationKeys = {
  list: (userId?: string) => ['simulations', userId] as const,
  attemptsBySim: (simId: string) => ['simulation_attempts', simId] as const,
  errorNotebook: (userId?: string) => ['error_notebook', userId] as const,
};

export function useSimulationsList() {
  const { user } = useAuth();
  return useQuery({
    queryKey: simulationKeys.list(user?.id),
    enabled: Boolean(user?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('simulations')
        .select('*')
        .eq('user_id', user!.id)
        .order('started_at', { ascending: false });
      if (error) throw error;
      return (data ?? []) as Simulation[];
    },
  });
}

export function useSimulationAttempts(simulationId: string | null) {
  const { user } = useAuth();
  return useQuery({
    queryKey: simulationId ? simulationKeys.attemptsBySim(simulationId) : ['simulation_attempts', 'none'],
    enabled: Boolean(simulationId && user?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_question_attempts')
        .select('*')
        .eq('simulation_id', simulationId!)
        .eq('user_id', user!.id);
      if (error) throw error;
      return (data ?? []) as UserQuestionAttempt[];
    },
  });
}

export function useErrorNotebook() {
  const { user } = useAuth();
  return useQuery({
    queryKey: simulationKeys.errorNotebook(user?.id),
    enabled: Boolean(user?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('error_notebook')
        .select('*, question:questions(*)')
        .eq('user_id', user!.id)
        .order('next_review_at', { ascending: true });
      if (error) throw error;
      return (data ?? []) as ErrorNotebookEntry[];
    },
  });
}

interface RecordAttemptPayload {
  question_id: string;
  selected_option: OptionKey;
  context: 'fixation' | 'simulation' | 'error_review';
  simulation_id?: string | null;
  time_spent_seconds?: number;
  flagged_for_review?: boolean;
}

export function useRecordAttempt() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: RecordAttemptPayload) => {
      if (!user) throw new Error('Usuário não autenticado');

      if (payload.simulation_id) {
        // Dentro de simulado: atualiza caso o usuário troque a alternativa antes de entregar
        const { data: existing } = await supabase
          .from('user_question_attempts')
          .select('id')
          .eq('simulation_id', payload.simulation_id)
          .eq('question_id', payload.question_id)
          .eq('user_id', user.id)
          .maybeSingle();

        if (existing) {
          const { data, error } = await supabase
            .from('user_question_attempts')
            .update({
              selected_option: payload.selected_option,
              time_spent_seconds: payload.time_spent_seconds ?? 0,
              flagged_for_review: payload.flagged_for_review ?? false,
              answered_at: new Date().toISOString(),
            })
            .eq('id', existing.id)
            .select()
            .single();
          if (error) throw error;
          return data as UserQuestionAttempt;
        }
      }

      const { data, error } = await supabase
        .from('user_question_attempts')
        .insert({
          user_id: user.id,
          question_id: payload.question_id,
          simulation_id: payload.simulation_id ?? null,
          context: payload.context,
          selected_option: payload.selected_option,
          time_spent_seconds: payload.time_spent_seconds ?? 0,
          flagged_for_review: payload.flagged_for_review ?? false,
        })
        .select()
        .single();
      if (error) throw error;
      return data as UserQuestionAttempt;
    },
    onSuccess: (_data, variables) => {
      if (variables.simulation_id) {
        qc.invalidateQueries({ queryKey: simulationKeys.attemptsBySim(variables.simulation_id) });
      }
      qc.invalidateQueries({ queryKey: simulationKeys.errorNotebook(user?.id) });
      qc.invalidateQueries({ queryKey: studyKeys.disciplinePerf(user?.id) });
      qc.invalidateQueries({ queryKey: studyKeys.topicPerf(user?.id) });
    },
  });
}

interface CreateSimulationPayload {
  title: string;
  mode: SimulationMode;
  question_ids: string[];
  time_limit_seconds: number | null;
  max_weighted_score: number;
  config?: Record<string, unknown>;
}

export function useCreateSimulation() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateSimulationPayload) => {
      if (!user) throw new Error('Usuário não autenticado');
      const { data, error } = await supabase
        .from('simulations')
        .insert({
          user_id: user.id,
          title: payload.title,
          mode: payload.mode,
          status: 'in_progress',
          question_ids: payload.question_ids,
          total_questions: payload.question_ids.length,
          time_limit_seconds: payload.time_limit_seconds,
          max_weighted_score: payload.max_weighted_score,
          config: payload.config ?? {},
        })
        .select()
        .single();
      if (error) throw error;
      return data as Simulation;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: simulationKeys.list(user?.id) });
    },
  });
}

export function useFinalizeSimulation() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      simulationId,
      timeSpentSeconds,
    }: {
      simulationId: string;
      timeSpentSeconds: number;
    }) => {
      const { data, error } = await supabase.rpc('finalize_simulation', {
        p_simulation_id: simulationId,
        p_time_spent_seconds: timeSpentSeconds,
      });
      if (error) throw error;
      return data as Simulation;
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: simulationKeys.list(user?.id) });
      qc.invalidateQueries({ queryKey: simulationKeys.attemptsBySim(variables.simulationId) });
      qc.invalidateQueries({ queryKey: simulationKeys.errorNotebook(user?.id) });
      qc.invalidateQueries({ queryKey: studyKeys.disciplinePerf(user?.id) });
      qc.invalidateQueries({ queryKey: studyKeys.topicPerf(user?.id) });
    },
  });
}

export function useUpdateErrorNote() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      error_reason,
      reflection_note,
    }: {
      id: string;
      error_reason: ErrorReason | null;
      reflection_note: string;
    }) => {
      const { data, error } = await supabase
        .from('error_notebook')
        .update({ error_reason, reflection_note })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data as ErrorNotebookEntry;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: simulationKeys.errorNotebook(user?.id) });
    },
  });
}
