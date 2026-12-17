import { Children, Fragment, useMemo, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useAcronymTooltip } from '../../contexts/AcronymTooltipContext';
import type { AcronymDiscipline } from '../../data/acronymsGlossary';
import { normalizeAcronymDiscipline, tokenizeAcronyms } from '../../lib/acronymMatcher';
import { AcronymBadge, type AcronymTone } from './AcronymText';

interface MarkdownWithAcronymsProps {
  children: string;
  discipline?: AcronymDiscipline | string | null;
  tone?: AcronymTone;
  disabled?: boolean;
}

function enhanceDirectTextChildren(
  children: ReactNode,
  discipline: AcronymDiscipline | undefined,
  tone: AcronymTone,
): ReactNode {
  return Children.map(children, (child, childIdx) => {
    if (typeof child !== 'string') return child;

    const segments = tokenizeAcronyms(child, discipline);
    if (segments.length === 1 && segments[0].type === 'text') {
      return child;
    }

    return (
      <Fragment key={`ac-${childIdx}`}>
        {segments.map((seg, idx) =>
          seg.type === 'acronym' ? (
            <AcronymBadge key={idx} label={seg.value} entry={seg.entry} tone={tone} />
          ) : (
            <Fragment key={idx}>{seg.value}</Fragment>
          ),
        )}
      </Fragment>
    );
  });
}

function stripAstNode<T extends Record<string, unknown>>(props: T): Omit<T, 'node'> {
  const clean = { ...props };
  delete clean.node;
  return clean;
}

/**
 * Wrapper para ReactMarkdown (com remarkGfm) que enriquece siglas com tooltips
 * ao passar o mouse, mantendo blocos de código (code/pre) intactos.
 */
export function MarkdownWithAcronyms({
  children,
  discipline,
  tone = 'light',
  disabled = false,
}: MarkdownWithAcronymsProps) {
  const { enabled } = useAcronymTooltip();
  const normalizedDiscipline = normalizeAcronymDiscipline(discipline);
  const active = enabled && !disabled;

  const components = useMemo<Components | undefined>(() => {
    if (!active) return undefined;

    const wrap = (content: ReactNode) =>
      enhanceDirectTextChildren(content, normalizedDiscipline, tone);

    return {
      p: ({ children: c, ...props }) => <p {...stripAstNode(props)}>{wrap(c)}</p>,
      li: ({ children: c, ...props }) => <li {...stripAstNode(props)}>{wrap(c)}</li>,
      td: ({ children: c, ...props }) => <td {...stripAstNode(props)}>{wrap(c)}</td>,
      th: ({ children: c, ...props }) => <th {...stripAstNode(props)}>{wrap(c)}</th>,
      strong: ({ children: c, ...props }) => <strong {...stripAstNode(props)}>{wrap(c)}</strong>,
      em: ({ children: c, ...props }) => <em {...stripAstNode(props)}>{wrap(c)}</em>,
      del: ({ children: c, ...props }) => <del {...stripAstNode(props)}>{wrap(c)}</del>,
      blockquote: ({ children: c, ...props }) => (
        <blockquote {...stripAstNode(props)}>{wrap(c)}</blockquote>
      ),
      h1: ({ children: c, ...props }) => <h1 {...stripAstNode(props)}>{wrap(c)}</h1>,
      h2: ({ children: c, ...props }) => <h2 {...stripAstNode(props)}>{wrap(c)}</h2>,
      h3: ({ children: c, ...props }) => <h3 {...stripAstNode(props)}>{wrap(c)}</h3>,
      h4: ({ children: c, ...props }) => <h4 {...stripAstNode(props)}>{wrap(c)}</h4>,
      h5: ({ children: c, ...props }) => <h5 {...stripAstNode(props)}>{wrap(c)}</h5>,
      h6: ({ children: c, ...props }) => <h6 {...stripAstNode(props)}>{wrap(c)}</h6>,
      a: ({ children: c, ...props }) => <a {...stripAstNode(props)}>{wrap(c)}</a>,
    };
  }, [active, normalizedDiscipline, tone]);

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}
