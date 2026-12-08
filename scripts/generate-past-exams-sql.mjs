import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const ROOT = path.resolve(import.meta.dirname, '..');
const TMP_BUNDLE = path.join(ROOT, '.tmp-past-exams-bundle.mjs');
const OUT_DIR = path.join(ROOT, 'supabase', 'seed_provas_fapec');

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

// Gabaritos definitivos oficiais transcritos diretamente dos PDFs de homologação
const OFFICIAL_UFMS_2022_KEYS = {
  1: 'D', 2: 'D', 3: 'E', 4: 'C', 5: 'B', 6: 'C', 7: 'A', 8: 'E', 9: 'B', 10: 'A',
  11: 'D', 12: 'E', 13: 'E', 14: 'A', 15: 'D', 16: 'E', 17: 'C', 18: 'D', 19: 'A', 20: 'B',
  21: 'D', 22: 'E', 23: 'A', 24: 'E', 25: 'B', 26: 'B', 27: 'C', 28: 'D', 29: 'A', 30: 'E',
  31: null, 32: 'B', 33: 'A', 34: 'A', 35: 'D', 36: 'B', 37: 'B', 38: 'E', 39: 'D', 40: 'C',
  41: 'E', 42: 'A', 43: 'D', 44: 'B', 45: 'B', 46: 'C', 47: 'E', 48: 'A', 49: 'C', 50: 'E',
  51: 'C', 52: 'D', 53: 'A', 54: 'D', 55: 'B', 56: 'A', 57: 'E', 58: 'C', 59: 'B', 60: 'D',
};

const OFFICIAL_UFGD_2025_KEYS = {
  1: 'A', 2: 'E', 3: 'D', 4: 'B', 5: 'E', 6: 'C', 7: 'A', 8: 'E', 9: 'A', 10: 'C',
  11: 'E', 12: 'D', 13: 'B', 14: 'C', 15: 'B', 16: 'C', 17: 'E', 18: 'A', 19: null, 20: 'D',
  21: 'B', 22: 'D', 23: 'C', 24: 'C', 25: 'B', 26: 'D', 27: 'E', 28: 'B', 29: 'D', 30: 'D',
  31: 'E', 32: 'C', 33: 'A', 34: 'E', 35: 'D', 36: null, 37: 'C', 38: 'E', 39: null, 40: 'E',
  41: 'D', 42: 'C', 43: 'B', 44: 'B', 45: 'C', 46: 'C', 47: 'B', 48: 'A', 49: 'B', 50: 'D',
};

const DISC_META = {
  ESP: { id: '10000000-0000-4000-8000-000000000001', slug: 'conhecimentos-especificos', name: 'Conhecimentos Específicos', qCount: 20, weight: 2, color: '#2563EB', icon: 'Cpu', order: 1 },
  LEG: { id: '10000000-0000-4000-8000-000000000002', slug: 'legislacao', name: 'Legislação', qCount: 10, weight: 2, color: '#7C3AED', icon: 'Scale', order: 2 },
  RLM: { id: '10000000-0000-4000-8000-000000000003', slug: 'raciocinio-logico', name: 'Raciocínio Lógico', qCount: 10, weight: 2, color: '#0891B2', icon: 'BrainCircuit', order: 3 },
  POR: { id: '10000000-0000-4000-8000-000000000004', slug: 'lingua-portuguesa', name: 'Língua Portuguesa', qCount: 15, weight: 1, color: '#059669', icon: 'BookOpen', order: 4 },
  ING: { id: '10000000-0000-4000-8000-000000000005', slug: 'lingua-inglesa', name: 'Língua Inglesa', qCount: 5, weight: 1, color: '#D97706', icon: 'Languages', order: 5 },
};

const entrySource = `
export { UFMS_2022_EXAM } from './src/data/pastExams/ufms2022.ts';
export { UFGD_2025_EXAM } from './src/data/pastExams/ufgd2025.ts';
export { getPastExamTopicUuid, getPastExamQuestionUuid } from './src/lib/pastExamUuids.ts';
`;

function validateExam(exam, expectedCount, expectedKeys, errors) {
  const passageIds = new Set();
  for (const p of exam.passages) {
    if (passageIds.has(p.id)) errors.push(`${exam.meta.id}: passage id duplicado ${p.id}`);
    passageIds.add(p.id);
    if (!p.contentMarkdown?.trim()) errors.push(`${exam.meta.id}: passage ${p.id} vazio`);
  }

  if (exam.questions.length !== expectedCount) {
    errors.push(`${exam.meta.id}: esperado ${expectedCount} questões, encontrado ${exam.questions.length}`);
  }

  const seenNums = new Set();
  const seenIds = new Set();
  const latexRe = /(?<!\\)\$[^$\n]{2,}\$/;

  for (const q of exam.questions) {
    if (seenNums.has(q.number)) errors.push(`${exam.meta.id}: Q${q.number} duplicada`);
    if (seenIds.has(q.id)) errors.push(`${exam.meta.id}: id duplicado ${q.id}`);
    seenNums.add(q.number);
    seenIds.add(q.id);

    const official = expectedKeys[q.number];
    if (official === null) {
      if (!q.isAnnulled || q.correctOption !== null) {
        errors.push(`${exam.meta.id} Q${q.number}: deveria ser ANULADA (isAnnulled=true, correctOption=null)`);
      }
    } else {
      if (q.isAnnulled || q.correctOption !== official) {
        errors.push(`${exam.meta.id} Q${q.number}: gabarito divergente! Oficial=${official}, encontrado=${q.correctOption} (annulled=${q.isAnnulled})`);
      }
    }

    if (q.passageId && !passageIds.has(q.passageId)) {
      errors.push(`${exam.meta.id} Q${q.number}: passageId não encontrado (${q.passageId})`);
    }
    if (q.imageUrl) {
      const localImg = path.join(ROOT, 'public', q.imageUrl.replace(/^\/+/, ''));
      if (!fs.existsSync(localImg)) {
        errors.push(`${exam.meta.id} Q${q.number}: imagem ausente em ${localImg}`);
      }
    }
    if (!q.statement?.trim()) errors.push(`${exam.meta.id} Q${q.number}: enunciado vazio`);
    if (latexRe.test(q.statement.replace(/R\$\s*[\d.,]+/g, 'BRL'))) {
      errors.push(`${exam.meta.id} Q${q.number}: possível LaTeX cru no enunciado`);
    }

    if (!Array.isArray(q.options) || q.options.length !== 5) {
      errors.push(`${exam.meta.id} Q${q.number}: esperado 5 alternativas`);
      continue;
    }
    if (q.options.map((o) => o.key).join('') !== 'ABCDE') {
      errors.push(`${exam.meta.id} Q${q.number}: chaves inválidas (${q.options.map((o) => o.key).join('')})`);
    }
    for (const o of q.options) {
      if (!o.text?.trim() || !o.explanation?.trim()) {
        errors.push(`${exam.meta.id} Q${q.number} (${o.key}): texto ou explicação vazia`);
      }
      if (!q.isAnnulled) {
        const startsCorreta = /^correta\b/i.test(o.explanation.trim());
        const startsIncorreta = /^incorreta\b/i.test(o.explanation.trim());
        if (startsCorreta && o.key !== q.correctOption) {
          errors.push(`${exam.meta.id} Q${q.number}: explicação de ${o.key} começa com Correta, gabarito oficial é ${q.correctOption}`);
        }
        if (startsIncorreta && o.key === q.correctOption) {
          errors.push(`${exam.meta.id} Q${q.number}: gabarito oficial ${o.key} tem explicação começando com Incorreta!`);
        }
      }
    }
  }

  for (let n = 1; n <= expectedCount; n++) {
    if (!seenNums.has(n)) errors.push(`${exam.meta.id}: Q${n} ausente!`);
  }
}

function discIdExpr(code) {
  return `(SELECT id FROM public.disciplines WHERE code = ${sqlStr(code)} LIMIT 1)`;
}

function buildSqlFile({ headerLines, exam, questions, getPastExamTopicUuid, getPastExamQuestionUuid }) {
  const passageMap = new Map(exam.passages.map((p) => [p.id, p]));
  const discCodes = [...new Set(questions.map((q) => q.mappedDiscipline).filter(Boolean))];

  const lines = [
    '-- ============================================================================',
    ...headerLines.map((h) => `-- ${h}`),
    '-- Arquivo 100% AUTOCONTIDO e IDEMPOTENTE (prefixos UUID 6200 / 6400).',
    '-- ============================================================================',
    '',
    'BEGIN;',
    '',
    '-- 1. Garante disciplinas',
    'INSERT INTO public.disciplines (id, slug, code, name, question_count, weight, color_hex, icon_name, display_order)',
    'VALUES',
    discCodes
      .map((code) => {
        const m = DISC_META[code];
        return `    (${sqlStr(m.id)}, ${sqlStr(m.slug)}, ${sqlStr(code)}, ${sqlStr(m.name)}, ${m.qCount}, ${m.weight.toFixed(2)}, ${sqlStr(m.color)}, ${sqlStr(m.icon)}, ${m.order})`;
      })
      .join(',\n'),
    'ON CONFLICT DO NOTHING;',
    '',
    '-- 2. Tópicos agrupadores da prova anterior (sem colisão com seed.sql / seed_edital)',
    'INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)',
    'VALUES',
    discCodes
      .map((code, idx) => {
        const tUuid = getPastExamTopicUuid(exam.meta.id, code);
        const tag = exam.meta.id === 'ufms-2022-gps' ? 'UFMS22' : 'UFGD25';
        const tCode = `PF-${tag}-${code}`;
        const tSlug = `prova-fapec-${exam.meta.id}-${code.toLowerCase()}`;
        const tTitle = `Prova Oficial ${exam.meta.institution}/${exam.meta.banca} ${exam.meta.year} — ${DISC_META[code].name}`;
        const tDesc = `${exam.meta.cargoName} (Cód. ${exam.meta.cargoCode}, aplicada em ${exam.meta.applicationDate}). ${exam.meta.answerKeyRef}.`;
        const order = exam.meta.id === 'ufms-2022-gps' ? 200 + idx : 220 + idx;
        return `    (${sqlStr(tUuid)}, ${discIdExpr(code)}, NULL, ${sqlStr(tCode)}, ${sqlStr(tSlug)}, ${sqlStr(tTitle)}, ${sqlStr(tDesc)}, ${DISC_META[code].weight >= 2 ? 5 : 4}, 60, ${order})`;
      })
      .join(',\n'),
    'ON CONFLICT (id) DO UPDATE SET',
    '    code = EXCLUDED.code,',
    '    slug = EXCLUDED.slug,',
    '    title = EXCLUDED.title,',
    '    description = EXCLUDED.description,',
    '    display_order = EXCLUDED.display_order;',
    '',
    '-- 3. Questões oficiais válidas (gabarito definitivo)',
    'INSERT INTO public.questions (id, discipline_id, topic_id, question_usage, difficulty, source, year, statement, options, correct_option, general_commentary, legal_or_normative_ref, tags, is_active)',
    'VALUES',
    questions
      .map((q) => {
        const qUuid = getPastExamQuestionUuid(exam.meta.id, q.number);
        const tUuid = getPastExamTopicUuid(exam.meta.id, q.mappedDiscipline);
        const source = `${exam.meta.banca} — ${exam.meta.institution} ${exam.meta.year} (Q${String(q.number).padStart(2, '0')})`;
        const parts = [];
        if (q.passageId && passageMap.has(q.passageId)) {
          const p = passageMap.get(q.passageId);
          parts.push(`> **Texto-base — ${p.title}**\n>\n${p.contentMarkdown.split('\n').map((l) => `> ${l}`).join('\n')}`);
          if (p.sourceCitation) parts.push(`*${p.sourceCitation}*`);
          parts.push('---');
        }
        parts.push(q.statement.trim());
        if (q.imageUrl) {
          parts.push(`\n![${q.imageCaption ?? `Figura Q${q.number}`}](${q.imageUrl})`);
        }
        const fullStatement = parts.join('\n\n');
        const fullCommentary = q.editalRelevanceNote
          ? `${q.commentary.trim()} [Nota Edital UFMS 2026: ${q.editalRelevanceNote.trim()}]`
          : q.commentary.trim();
        const tags = [...new Set([exam.meta.banca, `${exam.meta.institution}-${exam.meta.year}`, `relevancia:${q.editalRelevance}`, ...q.tags])];
        return `    (${sqlStr(qUuid)}, ${discIdExpr(q.mappedDiscipline)}, ${sqlStr(tUuid)}, 'both', 'medium', ${sqlStr(source)}, ${exam.meta.year}, ${sqlStr(fullStatement)}, ${sqlJsonb(q.options)}, ${sqlStr(q.correctOption)}, ${sqlStr(fullCommentary)}, ${sqlStr(q.legalOrNormativeRef ?? exam.meta.answerKeyRef)}, ${sqlTextArray(tags)}, TRUE)`;
      })
      .join(',\n'),
    'ON CONFLICT (id) DO UPDATE SET',
    '    source = EXCLUDED.source,',
    '    statement = EXCLUDED.statement,',
    '    options = EXCLUDED.options,',
    '    correct_option = EXCLUDED.correct_option,',
    '    general_commentary = EXCLUDED.general_commentary,',
    '    legal_or_normative_ref = EXCLUDED.legal_or_normative_ref,',
    '    tags = EXCLUDED.tags,',
    '    is_active = EXCLUDED.is_active;',
    '',
    'COMMIT;',
    '',
  ];
  return lines.join('\n');
}

function auditSql(filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  if (sql.includes('\0')) throw new Error(`${filePath}: null byte`);
  if (!sql.includes('\nBEGIN;\n') || !sql.trimEnd().endsWith('COMMIT;')) {
    throw new Error(`${filePath}: BEGIN/COMMIT ausente`);
  }
  let inStr = false;
  let cur = '';
  for (let i = 0; i < sql.length; i++) {
    if (sql[i] === "'") {
      if (inStr && sql[i + 1] === "'") {
        cur += "'";
        i++;
        continue;
      }
      if (inStr && sql.slice(i + 1, i + 8) === '::jsonb') {
        const parsed = JSON.parse(cur);
        if (!Array.isArray(parsed) || parsed.length !== 5) {
          throw new Error(`${filePath}: options jsonb inválido`);
        }
      }
      if (inStr) cur = '';
      inStr = !inStr;
    } else if (inStr) {
      cur += sql[i];
    }
  }
  if (inStr) throw new Error(`${filePath}: aspas simples desbalanceadas`);
}

async function main() {
  try {
    await build({
      stdin: { contents: entrySource, resolveDir: ROOT, loader: 'ts' },
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile: TMP_BUNDLE,
      logLevel: 'silent',
    });

    const mod = await import(`${pathToFileURL(TMP_BUNDLE).href}?t=${Date.now()}`);
    const { UFMS_2022_EXAM, UFGD_2025_EXAM, getPastExamTopicUuid, getPastExamQuestionUuid } = mod;

    const errors = [];
    validateExam(UFMS_2022_EXAM, 60, OFFICIAL_UFMS_2022_KEYS, errors);
    validateExam(UFGD_2025_EXAM, 50, OFFICIAL_UFGD_2025_KEYS, errors);

    if (errors.length > 0) {
      console.error(`FALHA NA VALIDAÇÃO DAS PROVAS (${errors.length} erro(s)):`);
      for (const e of errors) console.error('  - ' + e);
      process.exitCode = 1;
      return;
    }

    fs.mkdirSync(OUT_DIR, { recursive: true });
    for (const f of fs.readdirSync(OUT_DIR)) {
      if (f.endsWith('.sql')) fs.unlinkSync(path.join(OUT_DIR, f));
    }

    const ufmsValid = UFMS_2022_EXAM.questions.filter((q) => !q.isAnnulled && q.correctOption && q.mappedDiscipline);
    const ufmsBasicas = ufmsValid.filter((q) => q.number <= 30);
    const ufmsRlmEsp = ufmsValid.filter((q) => q.number > 30);

    const ufgdValid = UFGD_2025_EXAM.questions.filter((q) => !q.isAnnulled && q.correctOption && q.mappedDiscipline);
    const ufgdBasicas = ufgdValid.filter((q) => q.mappedDiscipline !== 'ESP');
    const ufgdInfra = ufgdValid.filter((q) => q.mappedDiscipline === 'ESP');

    const outputs = [
      {
        name: '01_ufms_2022_basicas_q01_a_q30.sql',
        exam: UFMS_2022_EXAM,
        questions: ufmsBasicas,
        headerLines: [
          'Prova Oficial UFMS / FAPEC 2022 — Cargo 2002 (Gestão de Projetos de Software)',
          `Bloco 1/2: Questões 01 a 30 (${ufmsBasicas.length} válidas — Português, Legislação e Conhecimentos Gerais/Inglês)`,
          'Gabarito Definitivo: Edital nº 33 - PROGEP/UFMS, de 04/04/2022.',
        ],
      },
      {
        name: '02_ufms_2022_rlm_e_especificas_q31_a_q60.sql',
        exam: UFMS_2022_EXAM,
        questions: ufmsRlmEsp,
        headerLines: [
          'Prova Oficial UFMS / FAPEC 2022 — Cargo 2002 (Gestão de Projetos de Software)',
          `Bloco 2/2: Questões 32 a 60 (${ufmsRlmEsp.length} válidas — RLM e Conhecimentos Específicos)`,
          'Nota: Q31 foi ANULADA no Gabarito Definitivo (omitida de public.questions por CHECK A-E NOT NULL; disponível na aba Provas FAPEC).',
        ],
      },
      {
        name: '03_ufgd_2025_portugues_e_legislacao.sql',
        exam: UFGD_2025_EXAM,
        questions: ufgdBasicas,
        headerLines: [
          'Prova Oficial UFGD / FAPEC 2025 — Cargo 2002 (Analista de TI — aplicada em 02/02/2025)',
          `Bloco 1/2 (Recomendado): Português e Legislação (${ufgdBasicas.length} válidas)`,
          'Nota: Q19 foi ANULADA e Q24–Q25 (Dourados/MS) ficam apenas na aba Provas FAPEC para não distorcer simulados da UFMS.',
        ],
      },
      {
        name: '04_ufgd_2025_especificas_infra_opcional.sql',
        exam: UFGD_2025_EXAM,
        questions: ufgdInfra,
        headerLines: [
          'Prova Oficial UFGD / FAPEC 2025 — Cargo 2002 (Infraestrutura, Segurança, Redes e Data Center)',
          `Bloco 2/2 (OPCIONAL): Conhecimentos Específicos de Infra/Redes (${ufgdInfra.length} válidas; Q36 e Q39 anuladas)`,
          'Execute apenas se quiser incluir questões de Infra/Redes/Datacenter no gerador de Simulados do Supabase.',
        ],
      },
    ];

    console.log('VALIDAÇÃO DAS 110 QUESTÕES OFICIAIS FAPEC APROVADA (0 ERROS)!');
    for (const o of outputs) {
      const fp = path.join(OUT_DIR, o.name);
      const sql = buildSqlFile({
        headerLines: o.headerLines,
        exam: o.exam,
        questions: o.questions,
        getPastExamTopicUuid,
        getPastExamQuestionUuid,
      });
      fs.writeFileSync(fp, sql, 'utf8');
      auditSql(fp);
      const kb = (fs.statSync(fp).size / 1024).toFixed(1);
      console.log(`  * ${o.name} — ${kb} KB (${o.questions.length} questões)`);
    }
  } finally {
    if (fs.existsSync(TMP_BUNDLE)) fs.unlinkSync(TMP_BUNDLE);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
