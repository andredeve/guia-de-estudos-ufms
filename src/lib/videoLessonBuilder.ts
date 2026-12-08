import type {
  EditalChecklistItem,
  EditalDisciplineSection,
} from '../data/ufmsEditalChecklist';
import type { EditalItemContent } from '../types/editalContent';
import type {
  VideoLessonDeck,
  VideoLessonSlide,
  VideoSlideBullet,
  VideoSlideMindMapBranch,
  VideoSlideTable,
} from '../types/videoLesson';

/** Remove formatação Markdown para exibição limpa em texto plano */
export function stripMarkdown(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/^>\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Converte símbolos técnicos, jurídicos e lógicos em português natural para narração TTS */
export function toSpokenPortuguese(raw: string): string {
  const clean = stripMarkdown(raw);
  return clean
    .replace(/§§\s*/g, 'parágrafos ')
    .replace(/§\s*(\d+)[º°]?/g, 'parágrafo $1º')
    .replace(/\barts\.\s*/gi, 'artigos ')
    .replace(/\bart\.\s*/gi, 'artigo ')
    .replace(/\binc\.\s*/gi, 'inciso ')
    .replace(/\bn[º°]\s*/gi, 'número ')
    .replace(/\bex\.:\s*/gi, 'por exemplo: ')
    .replace(/\bvs\.\s*/gi, 'versus ')
    .replace(/\s*×\s*/g, ' versus ')
    .replace(/\s*↔\s*/g, ' se e somente se ')
    .replace(/\s*→\s*/g, ' implica ')
    .replace(/\s*⇒\s*/g, ' implica ')
    .replace(/\s*∧\s*/g, ' e lógico ')
    .replace(/\s*∨\s*/g, ' ou lógico ')
    .replace(/\s*⊻\s*/g, ' ou exclusivo ')
    .replace(/¬\s*([a-zA-Z])/g, 'não $1')
    .replace(/\s*≠\s*/g, ' diferente de ')
    .replace(/\s*≡\s*/g, ' equivalente a ')
    .replace(/\s*≤\s*/g, ' menor ou igual a ')
    .replace(/\s*≥\s*/g, ' maior ou igual a ')
    .replace(/∀/g, 'para todo ')
    .replace(/∃/g, 'existe ')
    .replace(/2ⁿ/g, '2 elevado a n')
    .replace(/2⁴/g, '2 elevado à quarta')
    .replace(/2³/g, '2 ao cubo')
    .replace(/2²/g, '2 ao quadrado')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s*•\s*/g, '. ')
    .replace(/\s*\/\s*/g, ' ou ')
    .replace(/\.{2,}/g, '.')
    .replace(/:\s*\./g, '.')
    .replace(/!\./g, '!')
    .replace(/\?\./g, '?')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Quebra uma narração longa em legendas curtas e legíveis (estilo YouTube/Netflix) */
export function splitIntoCaptions(narration: string, maxChars = 110): string[] {
  const normalized = narration.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const sentences = normalized
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const captions: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= maxChars) {
      captions.push(sentence);
      continue;
    }
    const clauses = sentence.split(/(?<=[,;:])\s+/);
    let current = '';
    for (const clause of clauses) {
      if (!current) {
        current = clause;
      } else if (current.length + 1 + clause.length <= maxChars) {
        current = `${current} ${clause}`;
      } else {
        captions.push(current);
        current = clause;
      }
    }
    if (current) captions.push(current);
  }

  return captions.length > 0 ? captions : [normalized];
}

/** Estima a duração da fala em segundos considerando ritmo didático (~150 palavras/min) */
export function estimateSpeechSeconds(narration: string): number {
  const words = narration.trim().split(/\s+/).filter(Boolean).length;
  const raw = Math.ceil((words / 150) * 60) + 2;
  return Math.max(8, Math.min(raw, 95));
}

function parseBulletText(raw: string): VideoSlideBullet {
  const cleaned = raw.replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, '').trim();
  const boldColonMatch = cleaned.match(/^\*\*([^*]+?)\*\*:?\s*(.*)$/);
  if (boldColonMatch) {
    const lead = boldColonMatch[1].replace(/:$/, '').trim();
    const rest = stripMarkdown(boldColonMatch[2]);
    return rest ? { lead, text: rest } : { text: lead };
  }
  const plain = stripMarkdown(cleaned);
  const colonIdx = plain.indexOf(':');
  if (colonIdx > 2 && colonIdx <= 44) {
    return {
      lead: plain.slice(0, colonIdx).trim(),
      text: plain.slice(colonIdx + 1).trim(),
    };
  }
  return { text: plain };
}

interface ParsedSection {
  heading: string;
  paragraphs: string[];
  bullets: VideoSlideBullet[];
  tables: VideoSlideTable[];
  callouts: string[];
}

function parseTableBlock(lines: string[]): VideoSlideTable | null {
  if (lines.length < 2) return null;
  const parseCells = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => stripMarkdown(cell.trim()));

  const headers = parseCells(lines[0]);
  if (headers.length < 2) return null;

  // Linha 1 é o separador (| --- | --- |)
  const isSep = /^\|?[\s:|-]+\|?$/.test(lines[1].trim());
  const dataStart = isSep ? 2 : 1;
  const rows = lines
    .slice(dataStart)
    .map(parseCells)
    .filter((row) => row.some((cell) => cell.length > 0));

  if (rows.length === 0) return null;
  return { headers, rows };
}

function parseTheoryMarkdown(markdown: string): {
  docTitle: string;
  introParagraph: string;
  sections: ParsedSection[];
  globalCallouts: string[];
} {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let docTitle = '';
  const introParagraphs: string[] = [];
  const sections: ParsedSection[] = [];
  const globalCallouts: string[] = [];

  let current: ParsedSection | null = null;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    // Título H1
    if (line.startsWith('# ') && !docTitle) {
      docTitle = stripMarkdown(line.slice(2));
      i += 1;
      continue;
    }

    // Seção H2
    if (line.startsWith('## ')) {
      current = {
        heading: stripMarkdown(line.slice(3)),
        paragraphs: [],
        bullets: [],
        tables: [],
        callouts: [],
      };
      sections.push(current);
      i += 1;
      continue;
    }

    // Subtítulo H3 -> vira um bullet destacado ou inicia subtítulo
    if (line.startsWith('### ')) {
      const subTitle = stripMarkdown(line.slice(4));
      if (!current) {
        current = {
          heading: subTitle,
          paragraphs: [],
          bullets: [],
          tables: [],
          callouts: [],
        };
        sections.push(current);
      } else {
        current.paragraphs.push(subTitle);
      }
      i += 1;
      continue;
    }

    // Blockquote / Atenção de Prova
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      const text = stripMarkdown(quoteLines.join(' '));
      if (text) {
        globalCallouts.push(text);
        if (current) current.callouts.push(text);
      }
      continue;
    }

    // Tabela Markdown
    if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      const parsed = parseTableBlock(tableLines);
      if (parsed) {
        if (!current) {
          current = {
            heading: 'Quadro Comparativo',
            paragraphs: [],
            bullets: [],
            tables: [],
            callouts: [],
          };
          sections.push(current);
        }
        current.tables.push(parsed);
      }
      continue;
    }

    // Lista (bullet ou numerada)
    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const bullet = parseBulletText(line);
      if (!current) {
        current = {
          heading: 'Pontos Fundamentais',
          paragraphs: [],
          bullets: [],
          tables: [],
          callouts: [],
        };
        sections.push(current);
      }
      current.bullets.push(bullet);
      i += 1;
      continue;
    }

    // Parágrafo normal
    const paraLines: string[] = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    const cleanPara = stripMarkdown(paraLines.join(' '));
    if (cleanPara) {
      if (!current) {
        introParagraphs.push(cleanPara);
      } else {
        current.paragraphs.push(cleanPara);
      }
    }
  }

  return {
    docTitle,
    introParagraph: introParagraphs.join(' '),
    sections,
    globalCallouts,
  };
}

function parseMindMapBranches(mindMapMarkdown: string): VideoSlideMindMapBranch[] {
  const lines = mindMapMarkdown
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((l) => l.trim().startsWith('-'));

  const branches: VideoSlideMindMapBranch[] = [];
  let currentBranch: VideoSlideMindMapBranch | null = null;

  for (const rawLine of lines) {
    const indent = rawLine.search(/\S/);
    const text = stripMarkdown(rawLine.trim().replace(/^-\s*/, ''));
    if (!text) continue;

    if (indent === 0) {
      // Nó raiz (já representado pelo título do slide)
      continue;
    }

    if (indent <= 2) {
      currentBranch = { title: text, children: [] };
      branches.push(currentBranch);
    } else if (currentBranch) {
      if (currentBranch.children.length < 4) {
        currentBranch.children.push(text);
      }
    } else {
      currentBranch = { title: text, children: [] };
      branches.push(currentBranch);
    }
  }

  return branches.slice(0, 4);
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

/**
 * Gera automaticamente uma videoaula completa (slides visuais + roteiro falado + legendas)
 * a partir do conteúdo estruturado de qualquer um dos 87 itens do edital UFMS 2026.
 */
export function buildVideoLessonDeck(
  item: EditalChecklistItem,
  section: EditalDisciplineSection,
  content: EditalItemContent,
): VideoLessonDeck {
  const parsed = parseTheoryMarkdown(content.theoryMarkdown);
  const slides: VideoLessonSlide[] = [];

  const pushSlide = (partial: Omit<VideoLessonSlide, 'id' | 'index' | 'captions' | 'estimatedSeconds'>) => {
    const index = slides.length;
    const narration = toSpokenPortuguese(partial.narration);
    slides.push({
      ...partial,
      id: `${item.id}-s${String(index + 1).padStart(2, '0')}`,
      index,
      narration,
      captions: splitIntoCaptions(narration),
      estimatedSeconds: estimateSpeechSeconds(narration),
    });
  };

  // -------------------------------------------------------------------------
  // CENA 1: CAPA & INTRODUÇÃO DA AULA
  // -------------------------------------------------------------------------
  const weightNote =
    section.weight === 2
      ? `Atenção estratégica: ${section.name} tem peso 2 e vale ${section.maxPoints} pontos na prova da UFMS.`
      : `${section.name} vale ${section.maxPoints} pontos na prova objetiva da UFMS.`;

  const introSpeech = [
    `Olá! Bem-vindo à videoaula sobre ${item.title}, dentro de ${item.groupTitle}.`,
    weightNote,
    parsed.introParagraph
      ? parsed.introParagraph
      : `Nesta aula direta ao ponto, vamos dominar os conceitos centrais, as pegadinhas da banca FAPEC e resolver uma questão comentada no padrão do concurso.`,
  ].join(' ');

  pushSlide({
    kind: 'intro',
    badge: `${section.code} • Peso ${section.weight} (${section.maxPoints} pts)`,
    title: parsed.docTitle || item.title,
    subtitle: item.groupTitle,
    leadParagraph: parsed.introParagraph
      ? truncateText(parsed.introParagraph, 230)
      : `Aula estruturada com foco total no Edital UFMS 2026 (Cargo 503 — Analista de TI).`,
    keywords: content.keywords.slice(0, 8),
    narration: introSpeech,
  });

  // -------------------------------------------------------------------------
  // CENAS DO CORPO DA TEORIA (CONCEITOS + TABELAS COMPARATIVAS)
  // -------------------------------------------------------------------------
  for (const sec of parsed.sections) {
    const hasContent = sec.paragraphs.length > 0 || sec.bullets.length > 0;

    if (hasContent) {
      // Se houver muitos bullets, divide em no máximo 2 slides leves (até 4 bullets cada)
      const chunkSize = 4;
      const bulletChunks: VideoSlideBullet[][] = [];
      if (sec.bullets.length === 0) {
        bulletChunks.push([]);
      } else {
        for (let start = 0; start < sec.bullets.length; start += chunkSize) {
          bulletChunks.push(sec.bullets.slice(start, start + chunkSize));
        }
      }

      bulletChunks.slice(0, 2).forEach((chunk, chunkIdx) => {
        const isFirstChunk = chunkIdx === 0;
        const leadPara = isFirstChunk ? sec.paragraphs[0] : sec.paragraphs[1];
        const extraParas = isFirstChunk ? sec.paragraphs.slice(1, 3) : [];

        const displayBullets: VideoSlideBullet[] =
          chunk.length > 0
            ? chunk.map((b) => ({
                lead: b.lead,
                text: truncateText(b.text, 195),
              }))
            : extraParas.map((p) => ({ text: truncateText(p, 200) }));

        const spokenParts: string[] = [];
        if (isFirstChunk) {
          spokenParts.push(`Vamos agora ao ponto: ${sec.heading}.`);
        } else {
          spokenParts.push(`Continuando em ${sec.heading}:`);
        }
        if (leadPara) spokenParts.push(leadPara);
        for (const b of chunk) {
          spokenParts.push(b.lead ? `${b.lead}: ${b.text}.` : `${b.text}.`);
        }
        if (chunk.length === 0 && extraParas.length > 0) {
          spokenParts.push(...extraParas);
        }

        pushSlide({
          kind: 'concept',
          badge: isFirstChunk ? 'Conceito-Chave' : 'Aprofundamento',
          title:
            bulletChunks.length > 1 && chunkIdx > 0
              ? `${sec.heading} (continuação)`
              : sec.heading,
          leadParagraph: leadPara ? truncateText(leadPara, 220) : undefined,
          bullets: displayBullets,
          narration: spokenParts.join(' '),
        });
      });
    }

    // Cena dedicada para cada tabela comparativa da seção
    for (const tbl of sec.tables) {
      const compactRows = tbl.rows.slice(0, 6);
      const spokenRows = compactRows.slice(0, 5).map((row) => {
        const first = row[0] ?? '';
        const pairs = tbl.headers
          .slice(1)
          .map((h, idx) => (row[idx + 1] ? `${h}: ${row[idx + 1]}` : ''))
          .filter(Boolean)
          .join('; ');
        return pairs ? `${first} — ${pairs}.` : `${first}.`;
      });

      const tableIntro = sec.heading.toLowerCase().includes('quadro')
        ? `Observe o ${sec.heading.toLowerCase()}, um formato clássico de cobrança na prova.`
        : `Observe o quadro comparativo de ${sec.heading}, um formato clássico de cobrança na prova.`;

      const tableSpeech = [
        tableIntro,
        ...spokenRows,
      ].join(' ');

      pushSlide({
        kind: 'table',
        badge: 'Quadro Comparativo',
        title: sec.heading.toLowerCase().includes('quadro')
          ? sec.heading
          : `Comparativo: ${sec.heading}`,
        table: {
          headers: tbl.headers,
          rows: compactRows,
        },
        narration: tableSpeech,
      });
    }
  }

  // -------------------------------------------------------------------------
  // CENA: MAPA MENTAL / VISÃO ESTRUTURADA
  // -------------------------------------------------------------------------
  const branches = parseMindMapBranches(content.review.mindMapMarkdown);
  if (branches.length >= 2) {
    const branchSpeech = branches
      .map((b) =>
        b.children.length > 0
          ? `${b.title}, englobando ${b.children.slice(0, 3).join(', ')}.`
          : `${b.title}.`,
      )
      .join(' ');

    pushSlide({
      kind: 'mindmap',
      badge: 'Mapa Mental',
      title: `Visão Geral: ${item.title}`,
      subtitle: 'Conecte os blocos mentais para lembrar rápido no dia da prova',
      mindMapBranches: branches,
      narration: `Para consolidar tudo na memória visual, veja o mapa mental de ${item.title}. Organizamos o tema em ${branches.length} pilares: ${branchSpeech}`,
    });
  }

  // -------------------------------------------------------------------------
  // CENA: ATENÇÃO DE PROVA & PEGADINHAS FAPEC
  // -------------------------------------------------------------------------
  const trapsList: string[] = [];
  for (const callout of parsed.globalCallouts) {
    const cleanedCallout = callout.replace(/^Atenção de Prova\s*\(?FAPEC\)?:?\s*/i, '').trim();
    if (cleanedCallout) trapsList.push(cleanedCallout);
  }
  for (const trap of content.review.examTraps) {
    trapsList.push(stripMarkdown(trap));
  }

  if (trapsList.length > 0) {
    const topTraps = trapsList.slice(0, 4);
    const trapSpeech = [
      `Alerta de banca! Veja as pegadinhas mais perigosas que a FAPEC costuma usar em ${item.title}.`,
      ...topTraps.map((t, idx) => `Atenção ${idx + 1}: ${t}.`),
    ].join(' ');

    pushSlide({
      kind: 'callout',
      badge: 'Radar FAPEC • Pegadinhas',
      title: 'O que mais derruba candidatos na prova',
      subtitle: 'Fique atento a estas trocas de conceito e exceções',
      traps: topTraps.map((t) => truncateText(t, 220)),
      narration: trapSpeech,
    });
  }

  // -------------------------------------------------------------------------
  // CENA: QUESTÃO COMENTADA NA PRÁTICA
  // -------------------------------------------------------------------------
  const featuredQuestion =
    content.questions.find((q) => q.difficulty === 'medium') ?? content.questions[0];

  if (featuredQuestion) {
    const correctOpt = featuredQuestion.options.find(
      (o) => o.key === featuredQuestion.correct_option,
    );
    const questionSpeech = [
      `Agora vamos fixar na prática com uma questão no estilo FAPEC.`,
      featuredQuestion.statement,
      `O gabarito correto é a letra ${featuredQuestion.correct_option}: ${correctOpt?.text ?? ''}.`,
      correctOpt?.explanation || featuredQuestion.general_commentary,
    ].join(' ');

    pushSlide({
      kind: 'question',
      badge: 'Questão Comentada',
      title: 'Aplicação Direta no Padrão UFMS/FAPEC',
      questionPreview: {
        source: featuredQuestion.source,
        difficulty: featuredQuestion.difficulty,
        statement: truncateText(stripMarkdown(featuredQuestion.statement), 360),
        options: featuredQuestion.options.map((o) => ({
          key: o.key,
          text: truncateText(stripMarkdown(o.text), 135),
        })),
        correctOption: featuredQuestion.correct_option,
        explanation: truncateText(
          stripMarkdown(correctOpt?.explanation || featuredQuestion.general_commentary),
          280,
        ),
        legalRef: featuredQuestion.legal_or_normative_ref,
      },
      narration: questionSpeech,
    });
  }

  // -------------------------------------------------------------------------
  // CENA FINAL: FECHAMENTO & REVISÃO RELÂMPAGO
  // -------------------------------------------------------------------------
  const recapBullets = content.review.summaryBullets.slice(0, 5).map(parseBulletText);
  const recapSpeech = [
    `Fechando nossa aula de ${item.title}, guarde este resumo relâmpago de um minuto.`,
    ...recapBullets.map((b) => (b.lead ? `${b.lead}: ${b.text}.` : `${b.text}.`)),
    `Excelente trabalho! Agora pratique os flashcards e resolva as ${content.questions.length} questões comentadas deste tópico para consolidar o conteúdo.`,
  ].join(' ');

  pushSlide({
    kind: 'recap',
    badge: 'Resumo em 1 Minuto',
    title: `Fechamento: ${item.title}`,
    subtitle: 'Checklist mental antes de partir para as questões',
    bullets: recapBullets.map((b) => ({
      lead: b.lead,
      text: truncateText(b.text, 175),
    })),
    narration: recapSpeech,
  });

  const totalEstimatedSeconds = slides.reduce((acc, s) => acc + s.estimatedSeconds, 0);

  return {
    itemId: item.id,
    disciplineCode: section.code,
    disciplineName: section.name,
    disciplineColorHex: section.colorHex,
    weight: section.weight,
    maxPoints: section.maxPoints,
    groupTitle: item.groupTitle,
    title: item.title,
    totalEstimatedSeconds,
    slides,
  };
}

/** Formata segundos em mm:ss */
export function formatDurationMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/** Exporta o roteiro completo da aula em Markdown (para revisão, NotebookLM ou Edge TTS) */
export function exportDeckAsScriptMarkdown(deck: VideoLessonDeck): string {
  const lines: string[] = [
    `# Roteiro de Videoaula — ${deck.title}`,
    `> **Disciplina:** ${deck.disciplineName} (${deck.disciplineCode} • Peso ${deck.weight} • ${deck.maxPoints} pts)`,
    `> **Bloco do Edital:** ${deck.groupTitle}`,
    `> **Duração estimada:** ${formatDurationMMSS(deck.totalEstimatedSeconds)} (${deck.slides.length} cenas)`,
    '',
  ];

  let elapsed = 0;
  for (const slide of deck.slides) {
    lines.push(
      `## Cena ${slide.index + 1} [${formatDurationMMSS(elapsed)}] — ${slide.badge}: ${slide.title}`,
    );
    lines.push('');
    lines.push(slide.narration);
    lines.push('');
    elapsed += slide.estimatedSeconds;
  }

  return lines.join('\n');
}
