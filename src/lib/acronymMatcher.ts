import {
  ACRONYMS_GLOSSARY,
  type AcronymDiscipline,
  type AcronymEntry,
} from '../data/acronymsGlossary';

export interface ResolvedAcronym {
  acronym: string;
  fullName: string;
  category: string;
  note?: string;
}

export type AcronymTextSegment =
  | { type: 'text'; value: string }
  | { type: 'acronym'; value: string; entry: ResolvedAcronym };

const VALID_DISCIPLINES = new Set<string>(['ESP', 'LEG', 'RLM', 'POR', 'ING']);

export function normalizeAcronymDiscipline(
  code?: string | null,
): AcronymDiscipline | undefined {
  if (!code) return undefined;
  const upper = code.trim().toUpperCase();
  return VALID_DISCIPLINES.has(upper) ? (upper as AcronymDiscipline) : undefined;
}

function escapeRegex(literal: string): string {
  return literal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface CompiledMatcher {
  regex: RegExp;
  lookup: Map<string, ResolvedAcronym>;
}

const matcherCache = new Map<string, CompiledMatcher>();

function resolveEntry(
  entry: AcronymEntry,
  discipline?: AcronymDiscipline,
): ResolvedAcronym {
  const override = discipline ? entry.byDiscipline?.[discipline] : undefined;
  return {
    acronym: entry.acronym,
    fullName: override?.fullName ?? entry.fullName,
    category: override?.category ?? entry.category,
    note: override ? override.note : entry.note,
  };
}

function getMatcher(discipline?: AcronymDiscipline): CompiledMatcher {
  const cacheKey = discipline ?? 'DEFAULT';
  const cached = matcherCache.get(cacheKey);
  if (cached) return cached;

  const activeEntries = ACRONYMS_GLOSSARY.filter((entry) => {
    if (!entry.onlyInDisciplines) return true;
    return discipline ? entry.onlyInDisciplines.includes(discipline) : false;
  });

  // Ordena da sigla mais longa para a mais curta para que compostos
  // (ex.: MR-MPS-SW, ISO/IEC/IEEE, COUN/UFMS, CI/CD, DDoS) vençam sub-siglas.
  const sorted = [...activeEntries].sort((a, b) => b.acronym.length - a.acronym.length);

  const lookup = new Map<string, ResolvedAcronym>();
  const patterns: string[] = [];

  for (const entry of sorted) {
    const resolved = resolveEntry(entry, discipline);
    lookup.set(entry.acronym, resolved);

    const canPlural =
      entry.allowPluralS !== false && !/[sS]$/.test(entry.acronym);

    if (canPlural) {
      lookup.set(`${entry.acronym}s`, resolved);
      patterns.push(`${escapeRegex(entry.acronym)}s?`);
    } else {
      patterns.push(escapeRegex(entry.acronym));
    }
  }

  // Fronteiras Unicode: evita casar dentro de palavras ou números contíguos,
  // mas permite casar antes/depois de "/", "-", "(", ")", ":", ",", ".", etc.
  // Ex.: "496-COUN/UFMS", "BPMN/DMN/CMMN", "(PMBOK)", "ICTs,"
  const source = `(?<![A-Za-zÀ-ÿ0-9])(?:${patterns.join('|')})(?![A-Za-zÀ-ÿ0-9])`;
  const compiled: CompiledMatcher = {
    regex: new RegExp(source, 'g'),
    lookup,
  };

  matcherCache.set(cacheKey, compiled);
  return compiled;
}

/**
 * Divide uma string em trechos de texto comum e siglas reconhecidas.
 * Faz saída rápida quando não há nenhuma letra maiúscula.
 */
export function tokenizeAcronyms(
  text: string,
  discipline?: AcronymDiscipline,
): AcronymTextSegment[] {
  if (!text || text.length < 2 || !/[A-Z]/.test(text)) {
    return [{ type: 'text', value: text }];
  }

  const { regex, lookup } = getMatcher(discipline);
  regex.lastIndex = 0;

  const segments: AcronymTextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const matched = match[0];
    const entry = lookup.get(matched);
    if (!entry) continue;

    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }

    segments.push({
      type: 'acronym',
      value: matched,
      entry,
    });

    lastIndex = match.index + matched.length;
  }

  if (segments.length === 0) {
    return [{ type: 'text', value: text }];
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}

/** Verifica o significado de uma sigla específica */
export function lookupAcronym(
  token: string,
  discipline?: AcronymDiscipline,
): ResolvedAcronym | null {
  const { lookup } = getMatcher(discipline);
  return lookup.get(token) ?? null;
}
