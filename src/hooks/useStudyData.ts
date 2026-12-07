import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type {
  Discipline,
  DisciplinePerformance,
  Question,
  StudyStatus,
  Summary,
  Topic,
  TopicPerformance,
  UserProgress,
} from '../types/database';

export const studyKeys = {
  disciplines: ['disciplines'] as const,
  topics: ['topics'] as const,
  summaries: ['summaries'] as const,
  summaryByTopic: (topicId: string) => ['summary', topicId] as const,
  questions: ['questions'] as const,
  questionsByTopic: (topicId: string) => ['questions', 'topic', topicId] as const,
  userProgress: (userId?: string) => ['user_progress', userId] as const,
  disciplinePerf: (userId?: string) => ['v_user_discipline_performance', userId] as const,
  topicPerf: (userId?: string) => ['v_user_topic_performance', userId] as const,
};

export function useDisciplines() {
  return useQuery({
    queryKey: studyKeys.disciplines,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('disciplines')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw error;
      return (data ?? []) as Discipline[];
    },
  });
}

export function useTopics() {
  return useQuery({
    queryKey: studyKeys.topics,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('topics')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw error;
      return (data ?? []) as Topic[];
    },
  });
}

export function useAllSummariesMeta() {
  return useQuery({
    queryKey: studyKeys.summaries,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('summaries')
        .select('id, topic_id, title, reading_time_minutes, keywords');
      if (error) throw error;
      return (data ?? []) as Pick<Summary, 'id' | 'topic_id' | 'title' | 'reading_time_minutes' | 'keywords'>[];
    },
  });
}

export function useSummaryByTopic(topicId: string | null) {
  return useQuery({
    queryKey: topicId ? studyKeys.summaryByTopic(topicId) : ['summary', 'none'],
    enabled: Boolean(topicId),
    queryFn: async () => {
      if (!topicId) return null;
      const { data, error } = await supabase
        .from('summaries')
        .select('*')
        .eq('topic_id', topicId)
        .maybeSingle();
      if (error) throw error;
      return (data as Summary | null) ?? null;
    },
  });
}

export function useAllQuestions() {
  return useQuery({
    queryKey: studyKeys.questions,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: true });
      if (error) throw error;
      return (data ?? []) as Question[];
    },
  });
}

export function useQuestionsByTopic(topicId: string | null, childTopicIds: string[] = []) {
  const allIds = topicId ? [topicId, ...childTopicIds] : [];
  return useQuery({
    queryKey: ['questions', 'topic-tree', ...allIds],
    enabled: allIds.length > 0,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .in('topic_id', allIds)
        .eq('is_active', true);
      if (error) throw error;
      return (data ?? []) as Question[];
    },
  });
}

export function useUserProgressList() {
  const { user } = useAuth();
  return useQuery({
    queryKey: studyKeys.userProgress(user?.id),
    enabled: Boolean(user?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user!.id);
      if (error) throw error;
      return (data ?? []) as UserProgress[];
    },
  });
}

export function useDisciplinePerformance() {
  const { user } = useAuth();
  return useQuery({
    queryKey: studyKeys.disciplinePerf(user?.id),
    enabled: Boolean(user?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('v_user_discipline_performance')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw error;
      return (data ?? []) as DisciplinePerformance[];
    },
  });
}

export function useTopicPerformance() {
  const { user } = useAuth();
  return useQuery({
    queryKey: studyKeys.topicPerf(user?.id),
    enabled: Boolean(user?.id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('v_user_topic_performance')
        .select('*');
      if (error) throw error;
      return (data ?? []) as TopicPerformance[];
    },
  });
}

interface UpsertProgressPayload {
  topic_id: string;
  status?: StudyStatus;
  is_read?: boolean;
  review_count?: number;
  confidence_level?: number | null;
  checklist_state?: Record<string, boolean>;
  personal_notes?: string;
  last_reviewed_at?: string | null;
  next_review_at?: string | null;
}

export function useUpsertUserProgress() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpsertProgressPayload) => {
      if (!user) throw new Error('Usuário não autenticado');
      const { data, error } = await supabase
        .from('user_progress')
        .upsert(
          {
            user_id: user.id,
            ...payload,
          },
          { onConflict: 'user_id,topic_id' },
        )
        .select()
        .single();
      if (error) throw error;
      return data as UserProgress;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: studyKeys.userProgress(user?.id) });
      qc.invalidateQueries({ queryKey: studyKeys.disciplinePerf(user?.id) });
      qc.invalidateQueries({ queryKey: studyKeys.topicPerf(user?.id) });
    },
  });
}
