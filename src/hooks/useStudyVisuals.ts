import { useQuery } from '@tanstack/react-query';
import {
  loadVisualsForEditalItem,
  loadVisualsForSupabaseTopic,
} from '../data/studyVisuals';
import type { StudyVisualDiagram } from '../types/studyVisuals';

export function useEditalItemVisuals(itemId: string | null) {
  return useQuery<StudyVisualDiagram[]>({
    queryKey: ['edital_item_visuals', itemId],
    enabled: Boolean(itemId),
    staleTime: Infinity,
    queryFn: () => loadVisualsForEditalItem(itemId!),
  });
}

export function useSupabaseTopicVisuals(
  topicId: string | null,
  topicTitle: string,
  disciplineCode: string,
) {
  return useQuery<StudyVisualDiagram[]>({
    queryKey: ['supabase_topic_visuals', topicId, disciplineCode],
    enabled: Boolean(topicId),
    staleTime: Infinity,
    queryFn: () => loadVisualsForSupabaseTopic(topicId!, topicTitle, disciplineCode),
  });
}
