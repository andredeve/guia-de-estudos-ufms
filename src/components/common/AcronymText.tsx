import { Fragment, useMemo } from 'react';
import { useAcronymTooltip } from '../../contexts/AcronymTooltipContext';
import type { AcronymDiscipline } from '../../data/acronymsGlossary';
import {
  normalizeAcronymDiscipline,
  tokenizeAcronyms,
  type ResolvedAcronym,
} from '../../lib/acronymMatcher';

export type AcronymTone = 'light' | 'dark';

interface AcronymBadgeProps {
  label: string;
  entry: ResolvedAcronym;
  tone?: AcronymTone;
}

export function AcronymBadge({ label, entry, tone = 'light' }: AcronymBadgeProps) {
  const { showTooltip, hideTooltip } = useAcronymTooltip();

  const toneClasses =
    tone === 'dark'
      ? 'decoration-sky-300/80 hover:bg-white/15 hover:text-white hover:decoration-sky-200'
      : 'decoration-blue-400/80 hover:bg-blue-100/75 hover:text-blue-950 hover:decoration-blue-600';

  return (
    <abbr
      data-acronym={entry.acronym}
      aria-label={`${label} — ${entry.fullName}`}
      onMouseEnter={(e) => showTooltip(e.currentTarget, entry)}
      onMouseLeave={(e) => hideTooltip(e.currentTarget)}
      className={`underline decoration-dotted underline-offset-[3px] decoration-[1.5px] cursor-help rounded-[3px] px-[1px] -mx-[1px] transition-colors ${toneClasses}`}
    >
      {label}
    </abbr>
  );
}

interface AcronymTextProps {
  text: string | null | undefined;
  discipline?: AcronymDiscipline | string | null;
  tone?: AcronymTone;
  disabled?: boolean;
}

/**
 * Renderiza texto simples destacando automaticamente todas as siglas do glossário
 * com tooltip interativo ao passar o mouse.
 */
export function AcronymText({
  text,
  discipline,
  tone = 'light',
  disabled = false,
}: AcronymTextProps) {
  const { enabled } = useAcronymTooltip();
  const normalizedDiscipline = normalizeAcronymDiscipline(discipline);

  const segments = useMemo(() => {
    if (!text || disabled || !enabled) return null;
    const tokenized = tokenizeAcronyms(text, normalizedDiscipline);
    if (tokenized.length === 1 && tokenized[0].type === 'text') return null;
    return tokenized;
  }, [text, normalizedDiscipline, disabled, enabled]);

  if (!text) return null;
  if (!segments) return <>{text}</>;

  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === 'acronym' ? (
          <AcronymBadge key={idx} label={seg.value} entry={seg.entry} tone={tone} />
        ) : (
          <Fragment key={idx}>{seg.value}</Fragment>
        ),
      )}
    </>
  );
}
