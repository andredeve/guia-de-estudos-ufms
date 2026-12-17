import { UFMS_EDITAL_CHECKLIST_ITEMS } from '../ufmsEditalChecklist';
import { getEditalItemTopicUuid } from '../../lib/editalUuids';
import type { StudyVisualDiagram } from '../../types/studyVisuals';

type VisualShardKey =
  | 'espReqQual'
  | 'espProjScrum'
  | 'espBpmIn94'
  | 'leg'
  | 'rlm'
  | 'porIng';

const SHARD_ITEM_MAP: Record<VisualShardKey, readonly string[]> = {
  espReqQual: [
    'esp-01-1',
    'esp-01-2',
    'esp-01-3',
    'esp-02-1',
    'esp-02-2',
    'esp-02-3',
    'esp-02-4',
    'esp-02-5',
    'esp-02-6',
    'esp-03-1',
    'esp-03-2',
    'esp-03-3',
    'esp-03-4',
    'esp-03-5',
    'esp-03-6',
    'esp-03-7',
    'esp-03-8',
  ],
  espProjScrum: [
    'esp-04-1',
    'esp-04-2',
    'esp-04-3',
    'esp-04-4',
    'esp-04-5',
    'esp-05-1',
    'esp-05-2',
    'esp-05-3',
    'esp-05-4',
  ],
  espBpmIn94: [
    'esp-06-1',
    'esp-06-2',
    'esp-06-3',
    'esp-06-4',
    'esp-06-5',
    'esp-06-6',
    'esp-06-7',
    'esp-07-1',
    'esp-08-1',
    'esp-08-2',
    'esp-08-3',
    'esp-08-4',
    'esp-08-5',
    'esp-08-6',
    'esp-09-1',
    'esp-10-1',
    'esp-11-1',
    'esp-12-1',
  ],
  leg: ['leg-01', 'leg-02', 'leg-03', 'leg-04', 'leg-05', 'leg-06', 'leg-07'],
  rlm: [
    'rlm-01',
    'rlm-02',
    'rlm-03',
    'rlm-04',
    'rlm-05',
    'rlm-06',
    'rlm-07',
    'rlm-10',
    'rlm-11',
    'rlm-12',
    'rlm-13',
  ],
  porIng: [
    'por-03',
    'por-07',
    'por-08',
    'por-10',
    'por-11',
    'por-12',
    'por-13',
    'por-15',
    'por-16',
    'por-17',
    'por-18',
    'por-19',
    'ing-01',
    'ing-02',
    'ing-03',
    'ing-04',
  ],
};

/** Conjunto síncrono de todos os itens do Checklist que possuem ilustrações/diagramas */
export const EDITAL_ITEMS_WITH_VISUALS: ReadonlySet<string> = new Set(
  Object.values(SHARD_ITEM_MAP).flat(),
);

const ITEM_TO_SHARD = new Map<string, VisualShardKey>();
for (const [shard, ids] of Object.entries(SHARD_ITEM_MAP) as [VisualShardKey, readonly string[]][]) {
  for (const id of ids) {
    ITEM_TO_SHARD.set(id, shard);
  }
}

/** Mapa reverso de UUID determinístico de tópico do Supabase -> itemId do Checklist */
const TOPIC_UUID_TO_ITEM_ID = new Map<string, string>(
  UFMS_EDITAL_CHECKLIST_ITEMS.map((item) => [getEditalItemTopicUuid(item.id), item.id]),
);

const shardCache = new Map<VisualShardKey, StudyVisualDiagram[]>();

async function loadShard(shard: VisualShardKey): Promise<StudyVisualDiagram[]> {
  const cached = shardCache.get(shard);
  if (cached) return cached;

  let visuals: StudyVisualDiagram[] = [];
  switch (shard) {
    case 'espReqQual': {
      const m = await import('./espRequirementsAndQuality');
      visuals = m.ESP_REQUIREMENTS_QUALITY_VISUALS;
      break;
    }
    case 'espProjScrum': {
      const m = await import('./espProjectsAndScrum');
      visuals = m.ESP_PROJECTS_SCRUM_VISUALS;
      break;
    }
    case 'espBpmIn94': {
      const m = await import('./espBpmManagementAndIn94');
      visuals = m.ESP_BPM_MANAGEMENT_IN94_VISUALS;
      break;
    }
    case 'leg': {
      const m = await import('./legVisuals');
      visuals = m.LEG_VISUALS;
      break;
    }
    case 'rlm': {
      const m = await import('./rlmVisuals');
      visuals = m.RLM_VISUALS;
      break;
    }
    case 'porIng': {
      const m = await import('./porAndIngVisuals');
      visuals = m.POR_AND_ING_VISUALS;
      break;
    }
  }

  shardCache.set(shard, visuals);
  return visuals;
}

/** Carrega os esquemas visuais/desenhos de um item específico do Checklist do Edital */
export async function loadVisualsForEditalItem(itemId: string): Promise<StudyVisualDiagram[]> {
  const shard = ITEM_TO_SHARD.get(itemId);
  if (!shard) return [];
  const all = await loadShard(shard);
  return all.filter((v) => v.itemIds.includes(itemId));
}

function normalizeForMatch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Carrega os esquemas visuais correspondentes a um tópico da aba "Ementa & Resumos" (Supabase).
 * Prioriza o vínculo determinístico por UUID e usa palavras-chave como fallback para tópicos do seed inicial.
 */
export async function loadVisualsForSupabaseTopic(
  topicId: string,
  topicTitle: string,
  disciplineCode: string,
): Promise<StudyVisualDiagram[]> {
  const mappedItemId = TOPIC_UUID_TO_ITEM_ID.get(topicId);
  if (mappedItemId) {
    return loadVisualsForEditalItem(mappedItemId);
  }

  const code = disciplineCode.trim().toUpperCase();
  const candidateShards: VisualShardKey[] =
    code === 'ESP'
      ? ['espReqQual', 'espProjScrum', 'espBpmIn94']
      : code === 'LEG'
        ? ['leg']
        : code === 'RLM'
          ? ['rlm']
          : code === 'POR' || code === 'ING'
            ? ['porIng']
            : [];

  if (candidateShards.length === 0) return [];

  const normalizedTitle = normalizeForMatch(topicTitle);
  const loaded = (await Promise.all(candidateShards.map(loadShard))).flat();
  const matched = loaded.filter((v) => {
    if (code === 'POR' || code === 'ING') {
      if (v.discipline !== code) return false;
    }
    return (v.topicMatchKeywords ?? []).some((kw) =>
      normalizedTitle.includes(normalizeForMatch(kw)),
    );
  });

  return matched.slice(0, 2);
}
