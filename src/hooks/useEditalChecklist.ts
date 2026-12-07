import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export interface EditalChecklistProgress {
  item_id: string;
  theory_done: boolean;
  review_done: boolean;
  questions_done: boolean;
  notes: string;
}

export type EditalChecklistMap = Record<string, EditalChecklistProgress>;

interface ChecklistQueryResult {
  items: EditalChecklistMap;
  storageMode: 'supabase' | 'local_fallback';
}

function getLocalStorageKey(userId: string) {
  return `ufms_503_edital_checklist_${userId}`;
}

function readLocalChecklist(userId: string): EditalChecklistMap {
  try {
    const raw = window.localStorage.getItem(getLocalStorageKey(userId));
    if (!raw) return {};
    return JSON.parse(raw) as EditalChecklistMap;
  } catch {
    return {};
  }
}

function writeLocalChecklist(userId: string, map: EditalChecklistMap) {
  try {
    window.localStorage.setItem(getLocalStorageKey(userId), JSON.stringify(map));
  } catch {
    // ignora quota excedida
  }
}

export const editalChecklistKeys = {
  byUser: (userId?: string) => ['user_edital_checklist', userId] as const,
};

export function useEditalChecklist() {
  const { user } = useAuth();

  return useQuery<ChecklistQueryResult>({
    queryKey: editalChecklistKeys.byUser(user?.id),
    enabled: Boolean(user?.id),
    queryFn: async () => {
      const userId = user!.id;
      const { data, error } = await supabase
        .from('user_edital_checklist')
        .select('item_id, theory_done, review_done, questions_done, notes')
        .eq('user_id', userId);

      if (error) {
        // Caso a migration 002 ainda não tenha sido executada no Supabase,
        // garante funcionamento imediato via localStorage sem quebrar a UI.
        return {
          items: readLocalChecklist(userId),
          storageMode: 'local_fallback',
        };
      }

      const map: EditalChecklistMap = {};
      for (const row of data ?? []) {
        map[row.item_id as string] = {
          item_id: row.item_id as string,
          theory_done: Boolean(row.theory_done),
          review_done: Boolean(row.review_done),
          questions_done: Boolean(row.questions_done),
          notes: (row.notes as string) ?? '',
        };
      }
      writeLocalChecklist(userId, map);
      return { items: map, storageMode: 'supabase' };
    },
  });
}

export function useUpdateEditalChecklistItem() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (payload: EditalChecklistProgress) => {
      if (!user) throw new Error('Usuário não autenticado');

      const { error } = await supabase
        .from('user_edital_checklist')
        .upsert(
          {
            user_id: user.id,
            item_id: payload.item_id,
            theory_done: payload.theory_done,
            review_done: payload.review_done,
            questions_done: payload.questions_done,
            notes: payload.notes,
          },
          { onConflict: 'user_id,item_id' },
        );

      if (error) {
        // Salva no fallback local para não perder o clique do usuário
        const current = readLocalChecklist(user.id);
        const updated = { ...current, [payload.item_id]: payload };
        writeLocalChecklist(user.id, updated);
        return { payload, storageMode: 'local_fallback' as const };
      }

      const current = readLocalChecklist(user.id);
      writeLocalChecklist(user.id, { ...current, [payload.item_id]: payload });
      return { payload, storageMode: 'supabase' as const };
    },
    onMutate: async (payload) => {
      const key = editalChecklistKeys.byUser(user?.id);
      await qc.cancelQueries({ queryKey: key });
      const previous = qc.getQueryData<ChecklistQueryResult>(key);

      qc.setQueryData<ChecklistQueryResult>(key, (old) => ({
        storageMode: old?.storageMode ?? 'supabase',
        items: {
          ...(old?.items ?? {}),
          [payload.item_id]: payload,
        },
      }));

      return { previous };
    },
    onError: (_err, _payload, context) => {
      if (context?.previous) {
        qc.setQueryData(editalChecklistKeys.byUser(user?.id), context.previous);
      }
    },
    onSuccess: (res) => {
      const key = editalChecklistKeys.byUser(user?.id);
      qc.setQueryData<ChecklistQueryResult>(key, (old) => ({
        storageMode: res.storageMode,
        items: {
          ...(old?.items ?? {}),
          [res.payload.item_id]: res.payload,
        },
      }));
    },
  });
}
