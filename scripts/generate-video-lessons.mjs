import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const ROOT = path.resolve(import.meta.dirname, '..');
const TMP_BUNDLE = path.join(ROOT, '.tmp-video-lessons-bundle.mjs');
const OUTPUT_DIR = path.join(ROOT, 'scripts', 'output', 'videoaulas');
const PUBLIC_AUDIO_DIR = path.join(ROOT, 'public', 'videoaulas', 'audio');
const PUBLIC_MP4_DIR = path.join(ROOT, 'public', 'videoaulas', 'mp4');
const MANIFEST_PATH = path.join(ROOT, 'public', 'videoaulas', 'manifest.json');

function parseArgs(argv) {
  const opts = {
    item: null,
    discipline: null,
    voice: 'pt-BR-AntonioNeural',
    rate: '+5%',
    scriptsOnly: false,
    renderMp4: false,
    force: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--item' && argv[i + 1]) {
      opts.item = argv[++i];
    } else if (arg === '--discipline' && argv[i + 1]) {
      opts.discipline = argv[++i].toUpperCase();
    } else if (arg === '--voice' && argv[i + 1]) {
      opts.voice = argv[++i];
    } else if (arg === '--rate' && argv[i + 1]) {
      opts.rate = argv[++i];
    } else if (arg === '--scripts-only') {
      opts.scriptsOnly = true;
    } else if (arg === '--render-mp4') {
      opts.renderMp4 = true;
    } else if (arg === '--force') {
      opts.force = true;
    }
  }
  return opts;
}

const entrySource = `
export { EDITAL_DISCIPLINE_SECTIONS, UFMS_EDITAL_CHECKLIST_ITEMS } from './src/data/ufmsEditalChecklist.ts';
export { buildVideoLessonDeck, exportDeckAsScriptMarkdown } from './src/lib/videoLessonBuilder.ts';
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
  const opts = parseArgs(process.argv.slice(2));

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

    const mod = await import(pathToFileURL(TMP_BUNDLE).href);
    const {
      EDITAL_DISCIPLINE_SECTIONS,
      UFMS_EDITAL_CHECKLIST_ITEMS,
      ALL_CONTENT,
      buildVideoLessonDeck,
      exportDeckAsScriptMarkdown,
    } = mod;

    let targets = UFMS_EDITAL_CHECKLIST_ITEMS;
    if (opts.item) {
      targets = targets.filter((i) => i.id === opts.item);
    }
    if (opts.discipline) {
      targets = targets.filter((i) => i.disciplineCode === opts.discipline);
    }

    if (targets.length === 0) {
      console.error('Nenhum tópico encontrado para os filtros informados.');
      process.exitCode = 1;
      return;
    }

    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const generatedJsonPaths = [];
    let totalSlides = 0;
    let totalSeconds = 0;

    for (const item of targets) {
      const content = ALL_CONTENT[item.id];
      const section = EDITAL_DISCIPLINE_SECTIONS.find((s) => s.code === item.disciplineCode);
      if (!content || !section) continue;

      const deck = buildVideoLessonDeck(item, section, content);
      const md = exportDeckAsScriptMarkdown(deck);

      const jsonPath = path.join(OUTPUT_DIR, `${item.id}.json`);
      const mdPath = path.join(OUTPUT_DIR, `${item.id}.md`);

      fs.writeFileSync(jsonPath, JSON.stringify(deck, null, 2), 'utf8');
      fs.writeFileSync(mdPath, md, 'utf8');

      generatedJsonPaths.push(jsonPath);
      totalSlides += deck.slides.length;
      totalSeconds += deck.totalEstimatedSeconds;
    }

    const totalMinutes = Math.round(totalSeconds / 60);
    console.log(
      `[Videoaulas IA] ${generatedJsonPaths.length} roteiros gerados (${totalSlides} cenas, ~${totalMinutes} min estimados) em scripts/output/videoaulas/`,
    );

    if (opts.scriptsOnly) {
      console.log('[Videoaulas IA] Modo --scripts-only concluído.');
      return;
    }

    // Invoca o sintetizador Python Edge TTS gratuito
    const pyScript = path.join(ROOT, 'scripts', 'edge_tts_batch.py');
    const pyArgs = [
      pyScript,
      '--input-dir',
      OUTPUT_DIR,
      '--audio-dir',
      PUBLIC_AUDIO_DIR,
      '--mp4-dir',
      PUBLIC_MP4_DIR,
      '--manifest',
      MANIFEST_PATH,
      '--voice',
      opts.voice,
      '--rate',
      opts.rate,
      '--items',
      targets.map((t) => t.id).join(','),
    ];
    if (opts.renderMp4) pyArgs.push('--render-mp4');
    if (opts.force) pyArgs.push('--force');

    const pyCmd = process.platform === 'win32' ? 'python' : 'python3';
    console.log(
      `[Videoaulas IA] Gerando narração neural gratuita (${opts.voice}) via Edge TTS...`,
    );
    const res = spawnSync(pyCmd, pyArgs, { stdio: 'inherit', cwd: ROOT });
    if (res.status !== 0) {
      console.error(
        '\n[Dica] Certifique-se de ter instalado o Edge TTS gratuito:\n  pip install edge-tts\n',
      );
      process.exitCode = res.status ?? 1;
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
