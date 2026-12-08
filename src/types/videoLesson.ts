import type { EditalDisciplineCode } from '../data/ufmsEditalChecklist';
import type { OptionKey } from './database';

export type VideoSlideKind =
  | 'intro'
  | 'concept'
  | 'table'
  | 'callout'
  | 'mindmap'
  | 'question'
  | 'recap';

export interface VideoSlideBullet {
  lead?: string;
  text: string;
}

export interface VideoSlideTable {
  headers: string[];
  rows: string[][];
}

export interface VideoSlideMindMapBranch {
  title: string;
  children: string[];
}

export interface VideoSlideQuestionPreview {
  source: string;
  difficulty: 'easy' | 'medium' | 'hard';
  statement: string;
  options: { key: OptionKey; text: string }[];
  correctOption: OptionKey;
  explanation: string;
  legalRef?: string;
}

export interface VideoLessonSlide {
  id: string;
  index: number;
  kind: VideoSlideKind;
  badge: string;
  title: string;
  subtitle?: string;
  /** Parágrafo introdutório curto para visualização no slide */
  leadParagraph?: string;
  /** Lista de pontos visuais com destaque progressivo */
  bullets?: VideoSlideBullet[];
  /** Tabela comparativa visual */
  table?: VideoSlideTable;
  /** Lista de pegadinhas FAPEC / alertas de prova */
  traps?: string[];
  /** Ramos estruturados do mapa mental */
  mindMapBranches?: VideoSlideMindMapBranch[];
  /** Palavras-chave (capa) */
  keywords?: string[];
  /** Questão comentada ao vivo no final da aula */
  questionPreview?: VideoSlideQuestionPreview;
  /** Roteiro falado limpo e natural em PT-BR (usado pelo TTS do navegador e Edge TTS) */
  narration: string;
  /** Legendas curtas sincronizadas por proporção de tempo */
  captions: string[];
  /** Duração estimada em segundos (a 1.0x) */
  estimatedSeconds: number;
}

export interface VideoLessonDeck {
  itemId: string;
  disciplineCode: EditalDisciplineCode;
  disciplineName: string;
  disciplineColorHex: string;
  weight: number;
  maxPoints: number;
  groupTitle: string;
  title: string;
  totalEstimatedSeconds: number;
  slides: VideoLessonSlide[];
}

/** Manifesto opcional gerado pelo pipeline local (public/videoaulas/manifest.json) */
export interface VideoMediaManifestEntry {
  /** Lista de URLs relativas ou absolutas de MP3 por slide (índice 0..N-1) */
  audioSlides?: string[];
  /** Voz neural utilizada na geração (ex.: pt-BR-AntonioNeural) */
  voice?: string;
  /** URL de vídeo MP4 pré-renderizado ou hospedado (Supabase Storage / local / CDN) */
  mp4Url?: string;
  /** URL de vídeo do YouTube ou externo */
  youtubeUrl?: string;
  /** Data ISO da geração */
  generatedAt?: string;
}

export type VideoMediaManifest = Record<string, VideoMediaManifestEntry>;

export interface VideoLessonProgress {
  watched: boolean;
  lastSlideIndex: number;
  maxSlideReached: number;
  updatedAt?: string;
  /** URL personalizada adicionada pelo próprio aluno (YouTube / MP4 / Drive) */
  customVideoUrl?: string;
}

export interface VideoPlayerPreferences {
  rate: number;
  voiceURI: string;
  captionsEnabled: boolean;
  autoplayNext: boolean;
  muted: boolean;
  sourceMode: 'ai_interactive' | 'external_video';
}
