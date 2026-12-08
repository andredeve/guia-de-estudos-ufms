import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const ROOT = path.resolve(import.meta.dirname, '..');
const TMP_BUNDLE = path.join(ROOT, '.tmp-edital-bundle.mjs');
const OUTPUT_SQL = path.join(ROOT, 'supabase', 'seed_edital_completo.sql');
const OUTPUT_PARTS_DIR = path.join(ROOT, 'supabase', 'seed_edital_parts');

function sqlStr(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replaceAll("'", "''")}'`;
}

function sqlTextArray(arr) {
  if (!arr || arr.length === 0) return `ARRAY[]::text[]`;
  return `ARRAY[${arr.map((s) => sqlStr(s)).join(', ')}]`;
}

function sqlJsonb(obj) {
  return `${sqlStr(JSON.stringify(obj))}::jsonb`;
}

function slugify(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

const entrySource = `
export { EDITAL_DISCIPLINE_SECTIONS, UFMS_EDITAL_CHECKLIST_ITEMS } from './src/data/ufmsEditalChecklist.ts';
export {
  DISCIPLINE_UUID_MAP,
  getEditalGroupTopicUuid,
  getEditalItemTopicUuid,
  getEditalItemSummaryUuid,
  getEditalQuestionUuid,
} from './src/lib/editalUuids.ts';
import { ESP_PART1_CONTENT } from './src/data/editalContent/espPart1.ts';
import { ESP_PART2_CONTENT } from './src/data/editalContent/espPart2.ts';
import { ESP_PART3_CONTENT } from './src/data/editalContent/espPart3.ts';
import { ESP_PART4_CONTENT } from './src/data/editalContent/espPart4.ts';
import { ESP_PART5_CONTENT } from './src/data/editalContent/espPart5.ts';
import { LEG_CONTENT } from './src/data/editalContent/leg.ts';
import { RLM_PART1_CONTENT } from './src/data/editalContent/rlmPart1.ts';
import { RLM_PART2_CONTENT } from './src/data/editalContent/rlmPart2.ts';
import { POR_PART1_CONTENT } from './src/data/editalContent/porPart1.ts';
import { POR_PART2_CONTENT } from './src/data/editalContent/porPart2.ts';
import { ING_CONTENT } from './src/data/editalContent/ing.ts';

export const ALL_CONTENT = {
  ...ESP_PART1_CONTENT,
  ...ESP_PART2_CONTENT,
  ...ESP_PART3_CONTENT,
  ...ESP_PART4_CONTENT,
  ...ESP_PART5_CONTENT,
  ...LEG_CONTENT,
  ...RLM_PART1_CONTENT,
  ...RLM_PART2_CONTENT,
  ...POR_PART1_CONTENT,
  ...POR_PART2_CONTENT,
  ...ING_CONTENT,
};
`;

async function main() {
  try {
    await build({
      stdin: {
        contents: entrySource,
        resolveDir: ROOT,
        loader: 'ts',
      },
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile: TMP_BUNDLE,
      logLevel: 'silent',
    });

    const mod = await import(`${pathToFileURL(TMP_BUNDLE).href}?t=${Date.now()}`);
    const {
      EDITAL_DISCIPLINE_SECTIONS,
      UFMS_EDITAL_CHECKLIST_ITEMS,
      DISCIPLINE_UUID_MAP,
      getEditalGroupTopicUuid,
      getEditalItemTopicUuid,
      getEditalItemSummaryUuid,
      getEditalQuestionUuid,
      ALL_CONTENT,
    } = mod;

    const errors = [];
    const expectedIds = new Set(UFMS_EDITAL_CHECKLIST_ITEMS.map((i) => i.id));
    const actualIds = new Set(Object.keys(ALL_CONTENT));

    for (const id of expectedIds) {
      if (!actualIds.has(id)) errors.push(`Item ausente no conteúdo: ${id}`);
    }
    for (const id of actualIds) {
      if (!expectedIds.has(id)) errors.push(`Item extra desconhecido no conteúdo: ${id}`);
    }

    const answerDist = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    const uuidSet = new Set();
    const checkUuid = (u, label) => {
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4000-8000-[0-9a-f]{12}$/i.test(u)) {
        errors.push(`UUID inválido (${label}): ${u}`);
      }
      if (uuidSet.has(u)) {
        errors.push(`UUID duplicado (${label}): ${u}`);
      }
      uuidSet.add(u);
    };

    const latexPattern = /(?<!\\)\$[^$\n]{2,}\$/;
    const validKeys = ['A', 'B', 'C', 'D', 'E'];
    let totalQuestions = 0;
    let totalFlashcards = 0;

    for (const item of UFMS_EDITAL_CHECKLIST_ITEMS) {
      const c = ALL_CONTENT[item.id];
      if (!c) continue;
      if (c.itemId !== item.id) errors.push(`${item.id}: c.itemId divergente (${c.itemId})`);
      if (!c.theoryMarkdown || c.theoryMarkdown.trim().length < 200) {
        errors.push(`${item.id}: theoryMarkdown muito curto (${c.theoryMarkdown?.length ?? 0})`);
      }
      if (latexPattern.test(c.theoryMarkdown)) {
        // Ignora valores monetários tipo R$ 100 ... R$ 200
        const cleaned = c.theoryMarkdown.replace(/R\$\s*[\d.,]+/g, 'BRL');
        if (latexPattern.test(cleaned)) {
          errors.push(`${item.id}: possível LaTeX cru detectado em theoryMarkdown`);
        }
      }
      if (!c.keywords || c.keywords.length < 3) errors.push(`${item.id}: poucas keywords`);
      if (!c.review?.summaryBullets?.length) errors.push(`${item.id}: summaryBullets vazio`);
      if (!c.review?.mindMapMarkdown?.trim()) errors.push(`${item.id}: mindMapMarkdown vazio`);
      if (!c.review?.examTraps?.length) errors.push(`${item.id}: examTraps vazio`);
      if (!c.review?.checklist?.length) errors.push(`${item.id}: checklist vazio`);
      if (!c.review?.flashcards?.length) errors.push(`${item.id}: flashcards vazio`);
      totalFlashcards += c.review?.flashcards?.length ?? 0;

      if (!Array.isArray(c.questions) || c.questions.length !== 3) {
        errors.push(`${item.id}: esperado 3 questões, encontrado ${c.questions?.length ?? 0}`);
        continue;
      }

      c.questions.forEach((q, qi) => {
        totalQuestions += 1;
        if (!['easy', 'medium', 'hard'].includes(q.difficulty)) {
          errors.push(`${item.id} q${qi + 1}: difficulty inválida (${q.difficulty})`);
        }
        if (!validKeys.includes(q.correct_option)) {
          errors.push(`${item.id} q${qi + 1}: correct_option inválido (${q.correct_option})`);
        } else {
          answerDist[q.correct_option] += 1;
        }
        if (!Array.isArray(q.options) || q.options.length !== 5) {
          errors.push(`${item.id} q${qi + 1}: esperado 5 alternativas`);
          return;
        }
        const keys = q.options.map((o) => o.key).join('');
        if (keys !== 'ABCDE') {
          errors.push(`${item.id} q${qi + 1}: ordem/chaves de alternativas inválida (${keys})`);
        }
        let corretaCount = 0;
        for (const o of q.options) {
          if (!o.text?.trim() || !o.explanation?.trim()) {
            errors.push(`${item.id} q${qi + 1} (${o.key}): texto ou explicação vazia`);
          }
          const startsCorreta = /^correta\b/i.test(o.explanation.trim());
          if (startsCorreta) {
            corretaCount += 1;
            if (o.key !== q.correct_option) {
              errors.push(
                `${item.id} q${qi + 1}: explicação de ${o.key} começa com "Correta", mas gabarito é ${q.correct_option}`,
              );
            }
          } else if (o.key === q.correct_option) {
            const startsIncorreta = /^incorreta\b/i.test(o.explanation.trim());
            if (startsIncorreta) {
              errors.push(
                `${item.id} q${qi + 1}: gabarito ${o.key} tem explicação começando com "Incorreta"!`,
              );
            }
          }
        }
        if (corretaCount > 1) {
          errors.push(`${item.id} q${qi + 1}: mais de uma alternativa marcada como "Correta"`);
        }
        const cleanedStmt = q.statement.replace(/R\$\s*[\d.,]+/g, 'BRL');
        if (latexPattern.test(cleanedStmt)) {
          errors.push(`${item.id} q${qi + 1}: possível LaTeX cru no enunciado`);
        }
      });
    }

    if (errors.length > 0) {
      console.error(`FALHA NA VALIDAÇÃO (${errors.length} erro(s)):`);
      for (const e of errors) console.error('  - ' + e);
      process.exitCode = 1;
      return;
    }

    // Constrói SQL idempotente (transação atômica)
    const lines = [];
    lines.push('-- ============================================================================');
    lines.push('-- Seed Completo do Checklist do Edital UFMS 2026 — Cargo 503');
    lines.push('-- Gerado automaticamente a partir de src/data/editalContent/*.ts');
    lines.push(`-- Total: ${UFMS_EDITAL_CHECKLIST_ITEMS.length} tópicos | ${UFMS_EDITAL_CHECKLIST_ITEMS.length} resumos | ${totalFlashcards} flashcards | ${totalQuestions} questões (A–E)`);
    lines.push('-- Script 100% idempotente (seguro para reexecução no SQL Editor do Supabase)');
    lines.push('-- Prefixos UUID: 5100 (grupos), 5200 (itens), 5300 (resumos), 5400 (questões)');
    lines.push('-- Não colide com os registros do supabase/seed.sql inicial.');
    lines.push('-- ============================================================================');
    lines.push('');
    lines.push('BEGIN;');
    lines.push('');

    // 1. Disciplinas (garante existência caso seed.sql não tenha sido rodado antes)
    lines.push('-- 1. Disciplinas (garantia de integridade referencial)');
    const discMeta = {
      ESP: { slug: 'conhecimentos-especificos', name: 'Conhecimentos Específicos', icon: 'Cpu', order: 1 },
      LEG: { slug: 'legislacao', name: 'Legislação', icon: 'Scale', order: 2 },
      RLM: { slug: 'raciocinio-logico', name: 'Raciocínio Lógico', icon: 'BrainCircuit', order: 3 },
      POR: { slug: 'lingua-portuguesa', name: 'Língua Portuguesa', icon: 'BookOpen', order: 4 },
      ING: { slug: 'lingua-inglesa', name: 'Língua Inglesa', icon: 'Languages', order: 5 },
    };
    const buildDisciplineInsert = (codes) => {
      const uniqueCodes = [...new Set(codes)];
      return [
        'INSERT INTO public.disciplines (id, slug, code, name, question_count, weight, color_hex, icon_name, display_order)',
        'VALUES',
        uniqueCodes
          .map((code) => {
            const sec = EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === code);
            const m = discMeta[code];
            return `    (${sqlStr(DISCIPLINE_UUID_MAP[code])}, ${sqlStr(m.slug)}, ${sqlStr(sec.code)}, ${sqlStr(m.name)}, ${sec.questionCount}, ${sec.weight.toFixed(2)}, ${sqlStr(sec.colorHex)}, ${sqlStr(m.icon)}, ${m.order})`;
          })
          .join(',\n'),
        'ON CONFLICT DO NOTHING;',
      ];
    };

    const discIdExpr = (code) =>
      `(SELECT id FROM public.disciplines WHERE code = ${sqlStr(code)} LIMIT 1)`;

    lines.push(...buildDisciplineInsert(EDITAL_DISCIPLINE_SECTIONS.map((s) => s.code)));
    lines.push('');

    // Unicidade estrita de topics.code, topics.slug e integridade referencial
    const topicCodeSet = new Set();
    const topicSlugSet = new Set();
    const topicIdSet = new Set();
    const registerTopic = (id, code, slug, label) => {
      if (topicCodeSet.has(code)) errors.push(`topics.code duplicado (${label}): ${code}`);
      if (topicSlugSet.has(slug)) errors.push(`topics.slug duplicado (${label}): ${slug}`);
      topicCodeSet.add(code);
      topicSlugSet.add(slug);
      topicIdSet.add(id);
    };

    // 2. Tópicos Pai (Grupos do Edital) — código ED-<DISC>-G<NN> evita colisão com subtópicos ED-<DISC>-<NN>
    const groupRows = [];
    const groupRowByKey = new Map();
    const groupUuidByKey = new Map();
    const groupOrderByDisc = {};
    for (const item of UFMS_EDITAL_CHECKLIST_ITEMS) {
      const key = `${item.disciplineCode}::${item.groupCode}`;
      if (!groupUuidByKey.has(key)) {
        groupOrderByDisc[item.disciplineCode] = (groupOrderByDisc[item.disciplineCode] ?? 0) + 1;
        const gIdx = groupOrderByDisc[item.disciplineCode];
        const gUuid = getEditalGroupTopicUuid(item.disciplineCode, gIdx);
        checkUuid(gUuid, `group ${key}`);
        groupUuidByKey.set(key, gUuid);
        const discSection = EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === item.disciplineCode);
        const importance = discSection.weight >= 2 ? 5 : 4;
        const code = `ED-${item.disciplineCode}-G${String(gIdx).padStart(2, '0')}`;
        const slug = `edital-${item.disciplineCode.toLowerCase()}-g${String(gIdx).padStart(2, '0')}-${slugify(item.groupTitle)}`;
        registerTopic(gUuid, code, slug, `group ${key}`);
        const row = `    (${sqlStr(gUuid)}, ${discIdExpr(item.disciplineCode)}, NULL, ${sqlStr(code)}, ${sqlStr(slug)}, ${sqlStr(item.groupTitle)}, ${sqlStr('Grupo oficial do Edital Verticalizado UFMS 2026 (Cargo 503).')}, ${importance}, 60, ${100 + gIdx})`;
        groupRows.push(row);
        groupRowByKey.set(key, row);
      }
    }

    const buildGroupTopicsInsert = (rows) => [
      'INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)',
      'VALUES',
      rows.join(',\n'),
      'ON CONFLICT (id) DO UPDATE SET',
      '    code = EXCLUDED.code,',
      '    slug = EXCLUDED.slug,',
      '    title = EXCLUDED.title,',
      '    description = EXCLUDED.description,',
      '    importance_level = EXCLUDED.importance_level,',
      '    display_order = EXCLUDED.display_order;',
    ];

    lines.push('-- 2. Macrotópicos (Grupos do Edital Verticalizado)');
    lines.push(...buildGroupTopicsInsert(groupRows));
    lines.push('');

    // 3. Subtópicos (87 itens do checklist)
    const itemTopicRows = [];
    const itemTopicRowById = new Map();
    const childOrderByGroup = {};
    for (const item of UFMS_EDITAL_CHECKLIST_ITEMS) {
      const c = ALL_CONTENT[item.id];
      const tUuid = getEditalItemTopicUuid(item.id);
      checkUuid(tUuid, `topic ${item.id}`);
      const gKey = `${item.disciplineCode}::${item.groupCode}`;
      const parentUuid = groupUuidByKey.get(gKey);
      if (!topicIdSet.has(parentUuid)) {
        errors.push(`parent_topic_id ausente para ${item.id}: ${parentUuid}`);
      }
      childOrderByGroup[gKey] = (childOrderByGroup[gKey] ?? 0) + 1;
      const ord = childOrderByGroup[gKey];
      const discSection = EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === item.disciplineCode);
      const importance = discSection.weight >= 2 ? 5 : 3;
      const code = `ED-${item.id.toUpperCase()}`;
      const slug = `edital-${item.id.toLowerCase()}`;
      registerTopic(tUuid, code, slug, `item ${item.id}`);
      const desc = item.officialUrl
        ? `Item oficial do Edital UFMS 2026 (${item.groupTitle}). Ato oficial: ${item.officialUrl}`
        : `Item oficial do Edital UFMS 2026 (${item.groupTitle}).`;
      const minutes = Math.max(5, Math.min(180, Number(c.readingTimeMinutes) || 10));
      const row = `    (${sqlStr(tUuid)}, ${discIdExpr(item.disciplineCode)}, ${sqlStr(parentUuid)}, ${sqlStr(code)}, ${sqlStr(slug)}, ${sqlStr(item.title)}, ${sqlStr(desc)}, ${importance}, ${minutes}, ${ord})`;
      itemTopicRows.push(row);
      itemTopicRowById.set(item.id, row);
    }

    const buildItemTopicsInsert = (rows) => [
      'INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)',
      'VALUES',
      rows.join(',\n'),
      'ON CONFLICT (id) DO UPDATE SET',
      '    parent_topic_id = EXCLUDED.parent_topic_id,',
      '    code = EXCLUDED.code,',
      '    slug = EXCLUDED.slug,',
      '    title = EXCLUDED.title,',
      '    description = EXCLUDED.description,',
      '    importance_level = EXCLUDED.importance_level,',
      '    estimated_minutes = EXCLUDED.estimated_minutes,',
      '    display_order = EXCLUDED.display_order;',
    ];

    lines.push('-- 3. Subtópicos (87 itens oficiais do Checklist do Edital)');
    lines.push(...buildItemTopicsInsert(itemTopicRows));
    lines.push('');

    // 4. Resumos (Teoria + Revisão Relâmpago + Pegadinhas + Flashcards + Mapa Mental + Checklist)
    lines.push('-- 4. Resumos Completos (Teoria + Revisão + Mapa Mental + Checklist Ativo)');
    const summaryRows = [];
    const summaryRowByItemId = new Map();
    for (const item of UFMS_EDITAL_CHECKLIST_ITEMS) {
      const c = ALL_CONTENT[item.id];
      const sUuid = getEditalItemSummaryUuid(item.id);
      const tUuid = getEditalItemTopicUuid(item.id);
      checkUuid(sUuid, `summary ${item.id}`);

      const fullMarkdown = [
        c.theoryMarkdown.trim(),
        '',
        '---',
        '',
        '## Revisão Relâmpago (Em 1 Minuto)',
        ...c.review.summaryBullets.map((b) => `- ${b}`),
        '',
        '## Pegadinhas Clássicas de Prova (FAPEC)',
        ...c.review.examTraps.map((t) => `- ${t}`),
        '',
        '## Flashcards de Fixação',
        ...c.review.flashcards.map((f, i) => `${i + 1}. **${f.front}** — ${f.back}`),
      ].join('\n');

      const minutes = Math.max(1, Number(c.readingTimeMinutes) || 10);
      const row = `    (${sqlStr(sUuid)}, ${sqlStr(tUuid)}, ${sqlStr(item.title)}, ${sqlStr(fullMarkdown)}, ${sqlTextArray(c.keywords)}, ${sqlStr(c.review.mindMapMarkdown)}, ${sqlJsonb(c.review.checklist)}, ${minutes})`;
      summaryRows.push(row);
      summaryRowByItemId.set(item.id, row);
    }

    const buildSummariesInsert = (rows) => [
      'INSERT INTO public.summaries (id, topic_id, title, content_markdown, keywords, mind_map_markdown, review_checklist, reading_time_minutes)',
      'VALUES',
      rows.join(',\n'),
      'ON CONFLICT (id) DO UPDATE SET',
      '    title = EXCLUDED.title,',
      '    content_markdown = EXCLUDED.content_markdown,',
      '    keywords = EXCLUDED.keywords,',
      '    mind_map_markdown = EXCLUDED.mind_map_markdown,',
      '    review_checklist = EXCLUDED.review_checklist,',
      '    reading_time_minutes = EXCLUDED.reading_time_minutes;',
    ];

    lines.push(...buildSummariesInsert(summaryRows));
    lines.push('');

    // 5. Questões (261 questões comentadas A–E)
    lines.push('-- 5. Banco de Questões Comentadas A–E (Simulados + Fixação + Caderno de Erros)');
    const qRows = [];
    const questionRowsByItemId = new Map();
    for (const item of UFMS_EDITAL_CHECKLIST_ITEMS) {
      const c = ALL_CONTENT[item.id];
      const tUuid = getEditalItemTopicUuid(item.id);
      if (!topicIdSet.has(tUuid)) {
        errors.push(`questions.topic_id ausente para ${item.id}: ${tUuid}`);
      }
      const itemQRows = [];

      c.questions.forEach((q, qi) => {
        const qUuid = getEditalQuestionUuid(item.id, qi + 1);
        checkUuid(qUuid, `question ${item.id}-q${qi + 1}`);
        const row = `    (${sqlStr(qUuid)}, ${discIdExpr(item.disciplineCode)}, ${sqlStr(tUuid)}, 'both', ${sqlStr(q.difficulty)}, ${sqlStr(q.source)}, 2026, ${sqlStr(q.statement)}, ${sqlJsonb(q.options)}, ${sqlStr(q.correct_option)}, ${sqlStr(q.general_commentary)}, ${sqlStr(q.legal_or_normative_ref ?? null)}, ${sqlTextArray(q.tags)}, TRUE)`;
        qRows.push(row);
        itemQRows.push(row);
      });
      questionRowsByItemId.set(item.id, itemQRows);
    }

    const buildQuestionsInsert = (rows) => [
      'INSERT INTO public.questions (id, discipline_id, topic_id, question_usage, difficulty, source, year, statement, options, correct_option, general_commentary, legal_or_normative_ref, tags, is_active)',
      'VALUES',
      rows.join(',\n'),
      'ON CONFLICT (id) DO UPDATE SET',
      '    difficulty = EXCLUDED.difficulty,',
      '    source = EXCLUDED.source,',
      '    statement = EXCLUDED.statement,',
      '    options = EXCLUDED.options,',
      '    correct_option = EXCLUDED.correct_option,',
      '    general_commentary = EXCLUDED.general_commentary,',
      '    legal_or_normative_ref = EXCLUDED.legal_or_normative_ref,',
      '    tags = EXCLUDED.tags,',
      '    is_active = EXCLUDED.is_active;',
    ];

    lines.push(...buildQuestionsInsert(qRows));
    lines.push('');
    lines.push('COMMIT;');
    lines.push('');

    if (errors.length > 0) {
      console.error(`FALHA NA VALIDAÇÃO DE UUIDs (${errors.length} erro(s)):`);
      for (const e of errors) console.error('  - ' + e);
      process.exitCode = 1;
      return;
    }

    fs.writeFileSync(OUTPUT_SQL, lines.join('\n'), 'utf8');
    const sizeKb = (fs.statSync(OUTPUT_SQL).size / 1024).toFixed(1);

    // 6. Gera versões fracionadas (< 200 KB cada) para colar facilmente no SQL Editor do Supabase
    fs.mkdirSync(OUTPUT_PARTS_DIR, { recursive: true });
    for (const oldFile of fs.readdirSync(OUTPUT_PARTS_DIR)) {
      if (oldFile.endsWith('.sql')) fs.unlinkSync(path.join(OUTPUT_PARTS_DIR, oldFile));
    }

    const part01Lines = [
      '-- ============================================================================',
      '-- Parte 01/10: Disciplinas, 21 Macrotópicos e 87 Subtópicos do Edital UFMS 2026',
      '-- Opcional (as partes 02–10 também são autocontidas e criam seus tópicos).',
      '-- 100% idempotente — seguro para reexecutar no SQL Editor do Supabase.',
      '-- ============================================================================',
      '',
      'BEGIN;',
      '',
      '-- Disciplinas',
      ...buildDisciplineInsert(EDITAL_DISCIPLINE_SECTIONS.map((s) => s.code)),
      '',
      '-- Macrotópicos (21 grupos)',
      ...buildGroupTopicsInsert(groupRows),
      '',
      '-- Subtópicos (87 itens)',
      ...buildItemTopicsInsert(itemTopicRows),
      '',
      'COMMIT;',
      '',
    ];
    fs.writeFileSync(path.join(OUTPUT_PARTS_DIR, '01_topicos.sql'), part01Lines.join('\n'), 'utf8');

    const contentParts = [
      {
        file: '02_esp_requisitos.sql',
        label: 'ESP — Grupos 1 e 2 (Engenharia de Software e Requisitos)',
        match: (id) => id.startsWith('esp-01-') || id.startsWith('esp-02-'),
      },
      {
        file: '03_esp_qualidade_testes.sql',
        label: 'ESP — Grupo 3 (Qualidade de Software, Testes, CI, TDD e Refactoring)',
        match: (id) => id.startsWith('esp-03-'),
      },
      {
        file: '04_esp_pmbok_scrum.sql',
        label: 'ESP — Grupos 4 e 5 (PMBOK 6ª ed. e Scrum)',
        match: (id) => id.startsWith('esp-04-') || id.startsWith('esp-05-'),
      },
      {
        file: '05_esp_bpmn.sql',
        label: 'ESP — Grupo 6 (Notação BPMN e BPM)',
        match: (id) => id.startsWith('esp-06-'),
      },
      {
        file: '06_esp_mps_gestao_in94.sql',
        label: 'ESP — Grupos 7 a 12 (MPS.BR F, Gestão, Análise de Negócios, PMO, Portfólio e IN 94/2022)',
        match: (id) =>
          id.startsWith('esp-07-') ||
          id.startsWith('esp-08-') ||
          id.startsWith('esp-09-') ||
          id.startsWith('esp-10-') ||
          id.startsWith('esp-11-') ||
          id.startsWith('esp-12-'),
      },
      {
        file: '07_legislacao.sql',
        label: 'LEG — Legislação Federal e Normativos Internos UFMS',
        match: (id) => id.startsWith('leg-'),
      },
      {
        file: '08_rlm_completo.sql',
        label: 'RLM — Raciocínio Lógico Completo (13 itens)',
        match: (id) => id.startsWith('rlm-'),
      },
      {
        file: '09_portugues_parte1.sql',
        label: 'POR — Parte 1: Interpretação, Ortografia e Morfologia (por-01 a por-11)',
        match: (id) => id.startsWith('por-') && Number(id.slice(4)) <= 11,
      },
      {
        file: '10_portugues_parte2_e_ingles.sql',
        label: 'POR Parte 2 (Sintaxe: por-12 a por-19) + ING Completo (ing-01 a ing-04)',
        match: (id) => (id.startsWith('por-') && Number(id.slice(4)) >= 12) || id.startsWith('ing-'),
      },
    ];

    const coveredInParts = new Set();
    const partReports = [
      {
        file: '01_topicos.sql',
        items: UFMS_EDITAL_CHECKLIST_ITEMS.length,
        questions: 0,
        kb: (fs.statSync(path.join(OUTPUT_PARTS_DIR, '01_topicos.sql')).size / 1024).toFixed(1),
      },
    ];

    contentParts.forEach((part, idx) => {
      const partItems = UFMS_EDITAL_CHECKLIST_ITEMS.filter((it) => part.match(it.id));
      const pDiscCodes = [];
      const pGroupKeys = new Set();
      const pGroupRows = [];
      const pItemTopicRows = [];
      const pSummaries = [];
      const pQuestions = [];
      for (const it of partItems) {
        if (coveredInParts.has(it.id)) {
          throw new Error(`Item duplicado entre partes SQL: ${it.id}`);
        }
        coveredInParts.add(it.id);
        pDiscCodes.push(it.disciplineCode);
        const gKey = `${it.disciplineCode}::${it.groupCode}`;
        if (!pGroupKeys.has(gKey)) {
          pGroupKeys.add(gKey);
          pGroupRows.push(groupRowByKey.get(gKey));
        }
        pItemTopicRows.push(itemTopicRowById.get(it.id));
        pSummaries.push(summaryRowByItemId.get(it.id));
        pQuestions.push(...questionRowsByItemId.get(it.id));
      }
      const pNum = String(idx + 2).padStart(2, '0');
      const pLines = [
        '-- ============================================================================',
        `-- Parte ${pNum}/10: ${part.label}`,
        `-- Conteúdo: ${pGroupRows.length} grupo(s) + ${partItems.length} tópico(s)/resumo(s) + ${pQuestions.length} questão(ões) A–E`,
        '-- Arquivo 100% AUTOCONTIDO e IDEMPOTENTE: pode ser executado em qualquer ordem!',
        '-- ============================================================================',
        '',
        'BEGIN;',
        '',
        '-- Garante disciplina(s) e tópicos necessários (evita erro de FK 23503)',
        ...buildDisciplineInsert(pDiscCodes),
        '',
        ...buildGroupTopicsInsert(pGroupRows),
        '',
        ...buildItemTopicsInsert(pItemTopicRows),
        '',
        '-- Resumos (Teoria + Revisão + Pegadinhas + Flashcards + Mapa Mental + Checklist)',
        ...buildSummariesInsert(pSummaries),
        '',
        '-- Questões comentadas A–E',
        ...buildQuestionsInsert(pQuestions),
        '',
        'COMMIT;',
        '',
      ];
      const dest = path.join(OUTPUT_PARTS_DIR, part.file);
      fs.writeFileSync(dest, pLines.join('\n'), 'utf8');
      partReports.push({
        file: part.file,
        items: partItems.length,
        questions: pQuestions.length,
        kb: (fs.statSync(dest).size / 1024).toFixed(1),
      });
    });

    if (coveredInParts.size !== UFMS_EDITAL_CHECKLIST_ITEMS.length) {
      throw new Error(
        `Partes SQL cobriram ${coveredInParts.size}/${UFMS_EDITAL_CHECKLIST_ITEMS.length} itens!`,
      );
    }

    console.log('VALIDAÇÃO E GERAÇÃO SQL CONCLUÍDAS COM SUCESSO!');
    console.log(`- Itens validados: ${UFMS_EDITAL_CHECKLIST_ITEMS.length}/87`);
    console.log(`- Grupos pai: ${groupRows.length}`);
    console.log(`- Flashcards totais: ${totalFlashcards}`);
    console.log(`- Questões totais: ${totalQuestions}`);
    console.log(`- Distribuição de gabaritos:`, JSON.stringify(answerDist));
    console.log(`- Arquivo único (psql/CLI): ${OUTPUT_SQL} (${sizeKb} KB)`);
    console.log(`- Partes para SQL Editor (${partReports.length} arquivos em supabase/seed_edital_parts/):`);
    for (const r of partReports) {
      console.log(`  * ${r.file} — ${r.kb} KB (${r.items} itens, ${r.questions}q)`);
    }
  } finally {
    if (fs.existsSync(TMP_BUNDLE)) {
      fs.unlinkSync(TMP_BUNDLE);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
