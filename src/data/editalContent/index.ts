import type { EditalContentMap, EditalItemContent } from '../../types/editalContent';

export type EditalContentShard =
  | 'espPart1'
  | 'espPart2'
  | 'espPart3'
  | 'espPart4'
  | 'espPart5'
  | 'leg'
  | 'rlmPart1'
  | 'rlmPart2'
  | 'porPart1'
  | 'porPart2'
  | 'ing';

const shardCache = new Map<EditalContentShard, Promise<EditalContentMap>>();

export function getShardForItemId(itemId: string): EditalContentShard | null {
  if (itemId.startsWith('esp-01-') || itemId.startsWith('esp-02-')) return 'espPart1';
  if (itemId.startsWith('esp-03-')) return 'espPart2';
  if (itemId.startsWith('esp-04-') || itemId.startsWith('esp-05-')) return 'espPart3';
  if (itemId.startsWith('esp-06-')) return 'espPart4';
  if (
    itemId.startsWith('esp-07-') ||
    itemId.startsWith('esp-08-') ||
    itemId.startsWith('esp-09-') ||
    itemId.startsWith('esp-10-') ||
    itemId.startsWith('esp-11-') ||
    itemId.startsWith('esp-12-')
  ) {
    return 'espPart5';
  }
  if (itemId.startsWith('leg-')) return 'leg';
  if (itemId.startsWith('rlm-')) {
    const num = Number(itemId.slice(4));
    return num <= 7 ? 'rlmPart1' : 'rlmPart2';
  }
  if (itemId.startsWith('por-')) {
    const num = Number(itemId.slice(4));
    return num <= 11 ? 'porPart1' : 'porPart2';
  }
  if (itemId.startsWith('ing-')) return 'ing';
  return null;
}

export function loadEditalContentShard(shard: EditalContentShard): Promise<EditalContentMap> {
  const cached = shardCache.get(shard);
  if (cached) return cached;

  let loader: Promise<EditalContentMap>;
  switch (shard) {
    case 'espPart1':
      loader = import('./espPart1').then((m) => m.ESP_PART1_CONTENT);
      break;
    case 'espPart2':
      loader = import('./espPart2').then((m) => m.ESP_PART2_CONTENT);
      break;
    case 'espPart3':
      loader = import('./espPart3').then((m) => m.ESP_PART3_CONTENT);
      break;
    case 'espPart4':
      loader = import('./espPart4').then((m) => m.ESP_PART4_CONTENT);
      break;
    case 'espPart5':
      loader = import('./espPart5').then((m) => m.ESP_PART5_CONTENT);
      break;
    case 'leg':
      loader = import('./leg').then((m) => m.LEG_CONTENT);
      break;
    case 'rlmPart1':
      loader = import('./rlmPart1').then((m) => m.RLM_PART1_CONTENT);
      break;
    case 'rlmPart2':
      loader = import('./rlmPart2').then((m) => m.RLM_PART2_CONTENT);
      break;
    case 'porPart1':
      loader = import('./porPart1').then((m) => m.POR_PART1_CONTENT);
      break;
    case 'porPart2':
      loader = import('./porPart2').then((m) => m.POR_PART2_CONTENT);
      break;
    case 'ing':
      loader = import('./ing').then((m) => m.ING_CONTENT);
      break;
  }

  shardCache.set(shard, loader);
  return loader;
}

export async function loadEditalItemContent(itemId: string): Promise<EditalItemContent | null> {
  const shard = getShardForItemId(itemId);
  if (!shard) return null;
  const map = await loadEditalContentShard(shard);
  return map[itemId] ?? null;
}

export const ALL_EDITAL_CONTENT_SHARDS: EditalContentShard[] = [
  'espPart1',
  'espPart2',
  'espPart3',
  'espPart4',
  'espPart5',
  'leg',
  'rlmPart1',
  'rlmPart2',
  'porPart1',
  'porPart2',
  'ing',
];

export async function loadAllEditalContent(): Promise<EditalContentMap> {
  const maps = await Promise.all(ALL_EDITAL_CONTENT_SHARDS.map((s) => loadEditalContentShard(s)));
  return Object.assign({}, ...maps) as EditalContentMap;
}

export const QUESTIONS_PER_EDITAL_ITEM = 3;
