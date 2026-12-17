import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Clipboard,
  Download,
  ExternalLink,
  Film,
  GitBranch,
  HelpCircle,
  Link2,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Subtitles,
  Terminal,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  EditalChecklistItem,
  EditalDisciplineSection,
} from '../../data/ufmsEditalChecklist';
import type { EditalItemContent } from '../../types/editalContent';
import type {
  VideoLessonDeck,
  VideoLessonProgress,
  VideoLessonSlide,
  VideoMediaManifestEntry,
  VideoPlayerPreferences,
} from '../../types/videoLesson';
import {
  buildVideoLessonDeck,
  exportDeckAsScriptMarkdown,
  formatDurationMMSS,
} from '../../lib/videoLessonBuilder';
import { resolveExternalVideoUrl } from '../../lib/videoUrlUtils';
import { AcronymText } from '../common/AcronymText';

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];

interface AiVideoLessonPlayerProps {
  item: EditalChecklistItem;
  section: EditalDisciplineSection;
  content: EditalItemContent;
  progress: VideoLessonProgress;
  prefs: VideoPlayerPreferences;
  manifestEntry?: VideoMediaManifestEntry;
  hasPrevLesson?: boolean;
  hasNextLesson?: boolean;
  theoryDone?: boolean;
  onPrevLesson?: () => void;
  onNextLesson?: () => void;
  onUpdateProgress: (patch: Partial<VideoLessonProgress>) => void;
  onToggleWatched: (explicitValue?: boolean) => void;
  onSetCustomVideoUrl: (url: string) => void;
  onUpdatePrefs: (patch: Partial<VideoPlayerPreferences>) => void;
  onMarkTheoryDone?: () => void;
  onOpenStudyTab?: (tab: 'theory' | 'review' | 'questions') => void;
}

type DrawerTab = 'chapters' | 'script' | 'hybrid';

function pickBestPtBrVoice(voices: SpeechSynthesisVoice[], preferredURI: string): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  if (preferredURI) {
    const exact = voices.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }
  const ptBr = voices.filter((v) => v.lang.toLowerCase().startsWith('pt-br'));
  const pool = ptBr.length > 0 ? ptBr : voices.filter((v) => v.lang.toLowerCase().startsWith('pt'));
  if (pool.length === 0) return voices[0] ?? null;

  // Prioriza vozes neurais/naturais de alta qualidade
  const preferredPatterns = [
    /antonio.*natural|francisca.*natural|thalita.*natural/i,
    /natural|neural/i,
    /google.*portugu/i,
    /microsoft.*maria|microsoft.*daniel|microsoft.*francisca|microsoft.*antonio/i,
    /luciana|felipe/i,
  ];
  for (const rx of preferredPatterns) {
    const match = pool.find((v) => rx.test(v.name) || rx.test(v.voiceURI));
    if (match) return match;
  }
  return pool[0] ?? null;
}

export function AiVideoLessonPlayer({
  item,
  section,
  content,
  progress,
  prefs,
  manifestEntry,
  hasPrevLesson = false,
  hasNextLesson = false,
  theoryDone = false,
  onPrevLesson,
  onNextLesson,
  onUpdateProgress,
  onToggleWatched,
  onSetCustomVideoUrl,
  onUpdatePrefs,
  onMarkTheoryDone,
  onOpenStudyTab,
}: AiVideoLessonPlayerProps) {
  const deck: VideoLessonDeck = useMemo(
    () => buildVideoLessonDeck(item, section, content),
    [item, section, content],
  );

  // Resolve URL externa (prioriza URL personalizada do aluno; depois MP4/YouTube do manifesto)
  const effectiveExternalUrl =
    progress.customVideoUrl || manifestEntry?.mp4Url || manifestEntry?.youtubeUrl || '';
  const resolvedExternal = useMemo(
    () => resolveExternalVideoUrl(effectiveExternalUrl),
    [effectiveExternalUrl],
  );

  const hasNeuralAudio = Boolean(
    manifestEntry?.audioSlides && manifestEntry.audioSlides.length > 0,
  );

  const [sourceMode, setSourceMode] = useState<'ai_interactive' | 'external_video'>(() =>
    prefs.sourceMode === 'external_video' && resolvedExternal
      ? 'external_video'
      : 'ai_interactive',
  );

  const [slideIndex, setSlideIndex] = useState(() =>
    Math.min(progress.lastSlideIndex || 0, Math.max(0, deck.slides.length - 1)),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0); // 0..1
  const [activeCaptionIdx, setActiveCaptionIdx] = useState(0);
  const [lessonFinished, setLessonFinished] = useState(false);
  const [nextCountdown, setNextCountdown] = useState<number | null>(null);
  const [revealQuestionAnswer, setRevealQuestionAnswer] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('chapters');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [customUrlDraft, setCustomUrlDraft] = useState(progress.customVideoUrl ?? '');
  const [urlSavedFeedback, setUrlSavedFeedback] = useState(false);
  const [activeEngineLabel, setActiveEngineLabel] = useState<string>('Voz IA PT-BR');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playSessionRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const currentSlide: VideoLessonSlide =
    deck.slides[Math.min(slideIndex, deck.slides.length - 1)] ?? deck.slides[0];

  // Sincroniza quando o item muda (ex.: usuário clicou em "Próxima Aula" na playlist)
  useEffect(() => {
    stopPlaybackMedia();
    setSlideIndex(Math.min(progress.lastSlideIndex || 0, Math.max(0, deck.slides.length - 1)));
    setSlideProgress(0);
    setActiveCaptionIdx(0);
    setLessonFinished(false);
    setNextCountdown(null);
    setRevealQuestionAnswer(false);
    setCustomUrlDraft(progress.customVideoUrl ?? '');
    if (prefs.sourceMode === 'external_video' && resolvedExternal) {
      setSourceMode('external_video');
    } else {
      setSourceMode('ai_interactive');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  // Carrega vozes disponíveis do navegador (Web Speech API)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      const list = synth.getVoices();
      if (list.length > 0) setVoices(list);
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const ptVoices = useMemo(() => {
    const pt = voices.filter((v) => v.lang.toLowerCase().startsWith('pt'));
    return pt.length > 0 ? pt : voices;
  }, [voices]);

  const selectedVoice = useMemo(
    () => pickBestPtBrVoice(voices, prefs.voiceURI),
    [voices, prefs.voiceURI],
  );

  // Monitora tela cheia
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const stopPlaybackMedia = useCallback(() => {
    playSessionRef.current += 1;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignora erro de cancelamento
      }
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current = null;
    }
  }, []);

  // Cleanup ao desmontar
  useEffect(() => {
    return () => {
      stopPlaybackMedia();
    };
  }, [stopPlaybackMedia]);

  // Persiste o índice do último slide visitado
  useEffect(() => {
    onUpdateProgress({
      lastSlideIndex: slideIndex,
      maxSlideReached: slideIndex,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideIndex, item.id]);

  // Revela gabarito na cena de questão quando chega à segunda metade
  useEffect(() => {
    if (currentSlide?.kind !== 'question') {
      setRevealQuestionAnswer(false);
      return;
    }
    if (slideProgress >= 0.48) {
      setRevealQuestionAnswer(true);
    }
  }, [currentSlide?.kind, slideProgress]);

  const handleSlideFinished = useCallback(() => {
    if (slideIndex < deck.slides.length - 1) {
      setSlideIndex((prev) => prev + 1);
      setSlideProgress(0);
      setActiveCaptionIdx(0);
      setRevealQuestionAnswer(false);
    } else {
      setIsPlaying(false);
      setSlideProgress(1);
      setLessonFinished(true);
      onToggleWatched(true);
      if (prefs.autoplayNext && hasNextLesson && onNextLesson) {
        setNextCountdown(5);
      }
    }
  }, [
    slideIndex,
    deck.slides.length,
    onToggleWatched,
    prefs.autoplayNext,
    hasNextLesson,
    onNextLesson,
  ]);

  // Countdown de autoplay para a próxima aula
  useEffect(() => {
    if (nextCountdown === null) return;
    if (nextCountdown <= 0) {
      setNextCountdown(null);
      onNextLesson?.();
      return;
    }
    const id = window.setTimeout(() => {
      setNextCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [nextCountdown, onNextLesson]);

  // Motor principal de reprodução do slide atual (MP3 Neural Edge TTS -> Web Speech API -> Temporizador Visual)
  useEffect(() => {
    if (sourceMode !== 'ai_interactive' || !isPlaying || !currentSlide) {
      stopPlaybackMedia();
      return;
    }

    stopPlaybackMedia();
    const sessionId = playSessionRef.current;
    const captions =
      currentSlide.captions.length > 0 ? currentSlide.captions : [currentSlide.narration];

    const startVisualTimerFallback = (label: string) => {
      if (playSessionRef.current !== sessionId) return;
      setActiveEngineLabel(label);
      const durationMs = Math.max(4000, (currentSlide.estimatedSeconds * 1000) / prefs.rate);
      const startTime = Date.now();
      setSlideProgress(0);
      setActiveCaptionIdx(0);

      timerRef.current = window.setInterval(() => {
        if (playSessionRef.current !== sessionId) return;
        const elapsed = Date.now() - startTime;
        const pct = Math.min(1, elapsed / durationMs);
        setSlideProgress(pct);
        const capIdx = Math.min(captions.length - 1, Math.floor(pct * captions.length));
        setActiveCaptionIdx(capIdx);
        if (pct >= 1) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          handleSlideFinished();
        }
      }, 100);
    };

    const startWebSpeech = () => {
      if (playSessionRef.current !== sessionId) return;
      if (
        prefs.muted ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window)
      ) {
        startVisualTimerFallback(prefs.muted ? 'Modo Visual (Mudo)' : 'Modo Visual');
        return;
      }

      const synth = window.speechSynthesis;
      const voiceNameShort = selectedVoice?.name
        ? selectedVoice.name.replace(/Microsoft |Google /gi, '').slice(0, 24)
        : 'PT-BR';
      setActiveEngineLabel(`Voz IA • ${voiceNameShort}`);

      const totalChars = Math.max(
        1,
        captions.reduce((acc, c) => acc + c.length, 0),
      );
      let spokenCharsBefore = 0;

      const speakCaptionAt = (idx: number) => {
        if (playSessionRef.current !== sessionId) return;
        if (idx >= captions.length) {
          setSlideProgress(1);
          handleSlideFinished();
          return;
        }

        const text = captions[idx];
        setActiveCaptionIdx(idx);
        const startRatio = spokenCharsBefore / totalChars;
        const endRatio = (spokenCharsBefore + text.length) / totalChars;
        setSlideProgress(startRatio);

        // Temporizador suave intra-frase para barra de progresso contínua
        const estPhraseMs = Math.max(1200, ((text.split(/\s+/).length / 155) * 60000) / prefs.rate);
        const phraseStart = Date.now();
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
        }
        timerRef.current = window.setInterval(() => {
          if (playSessionRef.current !== sessionId) return;
          const frac = Math.min(0.96, (Date.now() - phraseStart) / estPhraseMs);
          setSlideProgress(startRatio + (endRatio - startRatio) * frac);
        }, 120);

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = selectedVoice?.lang || 'pt-BR';
        if (selectedVoice) utterance.voice = selectedVoice;
        utterance.rate = prefs.rate;
        utterance.pitch = 1.0;

        utterance.onend = () => {
          if (playSessionRef.current !== sessionId) return;
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          spokenCharsBefore += text.length;
          setSlideProgress(endRatio);
          speakCaptionAt(idx + 1);
        };

        utterance.onerror = (ev) => {
          if (playSessionRef.current !== sessionId) return;
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          // Se o navegador bloqueou autoplay ou cancelou voz, cai no modo visual sem travar
          if (ev.error === 'interrupted' || ev.error === 'canceled') return;
          startVisualTimerFallback('Modo Visual (TTS indisponível)');
        };

        try {
          synth.speak(utterance);
        } catch {
          startVisualTimerFallback('Modo Visual');
        }
      };

      speakCaptionAt(0);
    };

    // Tenta primeiro o MP3 neural gerado via Edge TTS se existir no manifesto
    const neuralAudioUrl = manifestEntry?.audioSlides?.[slideIndex];
    if (neuralAudioUrl && !prefs.muted) {
      const audio = new Audio(neuralAudioUrl);
      audio.playbackRate = prefs.rate;
      audio.muted = prefs.muted;
      audioRef.current = audio;
      setActiveEngineLabel(
        manifestEntry.voice
          ? `Áudio Neural • ${manifestEntry.voice.replace('pt-BR-', '')}`
          : 'Áudio Neural Edge TTS',
      );

      audio.ontimeupdate = () => {
        if (playSessionRef.current !== sessionId) return;
        const dur = audio.duration || currentSlide.estimatedSeconds;
        const pct = dur > 0 ? Math.min(1, audio.currentTime / dur) : 0;
        setSlideProgress(pct);
        const capIdx = Math.min(captions.length - 1, Math.floor(pct * captions.length));
        setActiveCaptionIdx(capIdx);
      };

      audio.onended = () => {
        if (playSessionRef.current !== sessionId) return;
        handleSlideFinished();
      };

      audio.onerror = () => {
        if (playSessionRef.current !== sessionId) return;
        audioRef.current = null;
        startWebSpeech();
      };

      audio.play().catch(() => {
        if (playSessionRef.current !== sessionId) return;
        audioRef.current = null;
        startWebSpeech();
      });
    } else {
      startWebSpeech();
    }

    return () => {
      stopPlaybackMedia();
    };
  }, [
    sourceMode,
    isPlaying,
    slideIndex,
    currentSlide,
    prefs.rate,
    prefs.muted,
    selectedVoice,
    manifestEntry,
    handleSlideFinished,
    stopPlaybackMedia,
  ]);

  // Atalhos de teclado quando o foco não está em inputs
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (sourceMode !== 'ai_interactive') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setNextCountdown(null);
        setLessonFinished(false);
        setIsPlaying((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        goToSlide(slideIndex + 1);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(slideIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideIndex, deck.slides.length, sourceMode]);

  const goToSlide = (targetIdx: number, autoStart?: boolean) => {
    const clamped = Math.max(0, Math.min(targetIdx, deck.slides.length - 1));
    setNextCountdown(null);
    setLessonFinished(false);
    setSlideIndex(clamped);
    setSlideProgress(0);
    setActiveCaptionIdx(0);
    setRevealQuestionAnswer(false);
    if (autoStart !== undefined) {
      setIsPlaying(autoStart);
    }
  };

  const handleTogglePlay = () => {
    setNextCountdown(null);
    if (lessonFinished) {
      setLessonFinished(false);
      setSlideIndex(0);
      setSlideProgress(0);
      setActiveCaptionIdx(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleToggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // fallback silencioso
    }
  };

  const handleCopyScript = async () => {
    const md = exportDeckAsScriptMarkdown(deck);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // ignora erro de clipboard
    }
  };

  const handleDownloadScript = () => {
    const md = exportDeckAsScriptMarkdown(deck);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roteiro-videoaula-${item.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const edgeTtsCmd = `node scripts/generate-video-lessons.mjs --item ${item.id}`;

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText(edgeTtsCmd);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // ignora
    }
  };

  const handleSaveCustomUrl = () => {
    onSetCustomVideoUrl(customUrlDraft);
    setUrlSavedFeedback(true);
    window.setTimeout(() => setUrlSavedFeedback(false), 2000);
    if (resolveExternalVideoUrl(customUrlDraft)) {
      setSourceMode('external_video');
      onUpdatePrefs({ sourceMode: 'external_video' });
      setIsPlaying(false);
    }
  };

  // Cálculo de minutagem acumulada para timeline e capítulos
  const chapterOffsets = useMemo(() => {
    let acc = 0;
    return deck.slides.map((s) => {
      const start = acc;
      acc += s.estimatedSeconds;
      return start;
    });
  }, [deck.slides]);

  const elapsedTotalSeconds = Math.round(
    (chapterOffsets[slideIndex] ?? 0) + currentSlide.estimatedSeconds * slideProgress,
  );

  // Destaque progressivo do bullet atual conforme slideProgress avança
  const activeBulletIdx = useMemo(() => {
    const count = currentSlide.bullets?.length ?? 0;
    if (count === 0 || !isPlaying) return -1;
    return Math.min(count - 1, Math.floor(slideProgress * count));
  }, [currentSlide.bullets?.length, slideProgress, isPlaying]);

  const activeCaptionText =
    currentSlide.captions[Math.min(activeCaptionIdx, Math.max(0, currentSlide.captions.length - 1))] ??
    '';

  return (
    <div className="space-y-4">
      {/* Barra superior de modo híbrido (Aula Interativa IA vs Vídeo MP4/YouTube) */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-2.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSourceMode('ai_interactive');
              onUpdatePrefs({ sourceMode: 'ai_interactive' });
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              sourceMode === 'ai_interactive'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Videoaula IA ({deck.slides.length} cenas)
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              if (resolvedExternal) {
                setSourceMode('external_video');
                onUpdatePrefs({ sourceMode: 'external_video' });
              } else {
                setDrawerTab('hybrid');
              }
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              sourceMode === 'external_video'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            {resolvedExternal ? 'Vídeo MP4 / YouTube' : 'Vincular MP4 / YouTube'}
          </button>

          {hasNeuralAudio && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Volume2 className="w-3 h-3" />
              Voz Neural Edge TTS pronta
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleWatched()}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              progress.watched
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {progress.watched ? 'Aula Assistida' : 'Marcar Assistida'}
          </button>

          {onMarkTheoryDone && !theoryDone && (
            <button
              type="button"
              onClick={onMarkTheoryDone}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
            >
              <Check className="w-3.5 h-3.5" />
              Concluir Teoria
            </button>
          )}
        </div>
      </div>

      {/* ==================== PALCO DO PLAYER ==================== */}
      {sourceMode === 'external_video' && resolvedExternal ? (
        <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-lg">
          <div className="aspect-video w-full bg-black">
            {resolvedExternal.kind === 'direct' ? (
              <video
                src={resolvedExternal.videoUrl}
                controls
                className="w-full h-full"
                onEnded={() => onToggleWatched(true)}
              />
            ) : (
              <iframe
                src={resolvedExternal.embedUrl}
                title={`Videoaula: ${item.title}`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )}
          </div>
          <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <div className="flex items-center gap-2 min-w-0">
              <Film className="w-4 h-4 text-rose-400 shrink-0" />
              <span className="truncate">{item.title}</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={resolvedExternal.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-300 hover:underline font-semibold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Abrir original
              </a>
              {hasNextLesson && onNextLesson && (
                <button
                  type="button"
                  onClick={onNextLesson}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold"
                >
                  Próxima Aula
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div
          ref={stageRef}
          className={`bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-xl flex flex-col select-none ${
            isFullscreen ? 'rounded-none h-screen' : ''
          }`}
        >
          {/* Área Visual 16:9 do Slide */}
          <div
            className={`relative w-full overflow-hidden flex flex-col justify-between ${
              isFullscreen ? 'flex-1' : 'min-h-[380px] sm:min-h-[450px] lg:aspect-[16/9]'
            }`}
            style={{
              background: `radial-gradient(circle at 85% 15%, ${deck.disciplineColorHex}33 0%, rgba(15,23,42,0.96) 52%, #020617 100%)`,
            }}
          >
            {/* Topo do Vídeo (HUD discreto) */}
            <div className="relative z-10 flex items-center justify-between gap-2 px-5 sm:px-7 pt-4 pb-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white shadow-sm shrink-0"
                  style={{ backgroundColor: deck.disciplineColorHex }}
                >
                  {deck.disciplineCode} • Peso {deck.weight}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/10 text-slate-200 border border-white/10 shrink-0">
                  {currentSlide.badge}
                </span>
                <span className="hidden sm:inline text-[11px] text-slate-400 truncate max-w-[280px]">
                  {deck.groupTitle}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-900/80 text-slate-300 border border-white/10">
                  {isPlaying && !prefs.muted ? (
                    <span className="inline-flex items-end gap-0.5 h-3">
                      <span className="w-0.5 bg-emerald-400 animate-pulse h-2" />
                      <span className="w-0.5 bg-emerald-400 animate-bounce h-3" />
                      <span className="w-0.5 bg-emerald-400 animate-pulse h-1.5" />
                    </span>
                  ) : (
                    <Sparkles className="w-3 h-3 text-amber-400" />
                  )}
                  {activeEngineLabel}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-white/10 text-slate-200 tabular-nums">
                  {slideIndex + 1} / {deck.slides.length}
                </span>
              </div>
            </div>

            {/* Corpo Visual da Cena */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-5 sm:px-9 py-3 overflow-y-auto">
              <SlideCanvas
                slide={currentSlide}
                discipline={section.code}
                accentHex={deck.disciplineColorHex}
                activeBulletIdx={activeBulletIdx}
                revealQuestionAnswer={revealQuestionAnswer}
                onToggleRevealAnswer={() => setRevealQuestionAnswer((v) => !v)}
              />
            </div>

            {/* Legendas Sincronizadas (CC) */}
            {prefs.captionsEnabled && activeCaptionText && !lessonFinished && (
              <div className="relative z-10 px-4 sm:px-10 pb-3 pt-1 flex justify-center pointer-events-none">
                <div className="max-w-3xl bg-slate-950/85 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 text-center shadow-lg">
                  <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
                    {activeCaptionText}
                  </p>
                </div>
              </div>
            )}

            {/* Overlay de Play inicial (quando parado no início do slide 0) */}
            {!isPlaying && !lessonFinished && slideIndex === 0 && slideProgress === 0 && (
              <div className="absolute inset-0 z-20 bg-slate-950/35 flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="group flex flex-col items-center gap-3 focus:outline-none"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl ring-4 ring-white/20 group-hover:scale-105 transition"
                    style={{ backgroundColor: deck.disciplineColorHex }}
                  >
                    <Play className="w-9 h-9 fill-white ml-1" />
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-slate-900/90 border border-white/15 text-xs font-bold text-white shadow-lg">
                    Iniciar Videoaula • {formatDurationMMSS(deck.totalEstimatedSeconds)}
                  </span>
                </button>
              </div>
            )}

            {/* Overlay de Conclusão da Aula */}
            {lessonFinished && (
              <div className="absolute inset-0 z-20 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-6">
                <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-2xl p-6 text-center shadow-2xl space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Videoaula Concluída
                    </div>
                    <h3 className="text-lg font-extrabold text-white mt-1 leading-snug">
                      {item.title}
                    </h3>
                    {nextCountdown !== null && hasNextLesson && (
                      <p className="text-xs text-slate-300 mt-2">
                        Iniciando próxima aula em{' '}
                        <strong className="text-blue-400 tabular-nums">{nextCountdown}s</strong>…
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setNextCountdown(null);
                        goToSlide(0, true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reassistir
                    </button>

                    {onOpenStudyTab && (
                      <button
                        type="button"
                        onClick={() => {
                          setNextCountdown(null);
                          onOpenStudyTab('questions');
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        Resolver Questões
                      </button>
                    )}

                    {hasNextLesson && onNextLesson && (
                      <button
                        type="button"
                        onClick={() => {
                          setNextCountdown(null);
                          onNextLesson();
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition"
                      >
                        Próxima Aula
                        <SkipForward className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {nextCountdown !== null && (
                    <button
                      type="button"
                      onClick={() => setNextCountdown(null)}
                      className="text-[11px] font-semibold text-slate-400 hover:text-white underline"
                    >
                      Cancelar avanço automático
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Barra de Capítulos + Controles de Reprodução */}
          <div className="bg-slate-900 border-t border-slate-800 px-4 py-3 space-y-2.5">
            {/* Timeline Segmentada por Cena (estilo YouTube Chapters) */}
            <div className="flex items-center gap-1">
              {deck.slides.map((s, idx) => {
                const isPast = idx < slideIndex;
                const isCurrent = idx === slideIndex;
                const fillPct = isPast ? 100 : isCurrent ? Math.round(slideProgress * 100) : 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx, isPlaying)}
                    title={`Cena ${idx + 1}: ${s.title} (${formatDurationMMSS(s.estimatedSeconds)})`}
                    style={{ flexGrow: Math.max(1, s.estimatedSeconds) }}
                    className="group relative h-2 rounded-full bg-slate-700/80 hover:h-2.5 transition-all overflow-hidden cursor-pointer"
                  >
                    <div
                      className="h-full rounded-full transition-all duration-150"
                      style={{
                        width: `${fillPct}%`,
                        backgroundColor: deck.disciplineColorHex,
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Controles */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {hasPrevLesson && onPrevLesson && (
                  <button
                    type="button"
                    onClick={onPrevLesson}
                    title="Aula anterior"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  title={isPlaying ? 'Pausar (Espaço)' : 'Reproduzir (Espaço)'}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-sm"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-white" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      {lessonFinished ? 'Reassistir' : 'Play'}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={slideIndex === 0}
                  onClick={() => goToSlide(slideIndex - 1, isPlaying)}
                  title="Cena anterior (←)"
                  className="px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 transition"
                >
                  ← Cena
                </button>
                <button
                  type="button"
                  disabled={slideIndex >= deck.slides.length - 1}
                  onClick={() => goToSlide(slideIndex + 1, isPlaying)}
                  title="Próxima cena (→)"
                  className="px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 transition"
                >
                  Cena →
                </button>

                <span className="text-[11px] font-semibold text-slate-400 tabular-nums ml-1">
                  {formatDurationMMSS(elapsedTotalSeconds)} /{' '}
                  {formatDurationMMSS(deck.totalEstimatedSeconds)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {/* Seletor de Velocidade */}
                <select
                  aria-label="Velocidade de reprodução"
                  value={prefs.rate}
                  onChange={(e) => onUpdatePrefs({ rate: Number(e.target.value) })}
                  className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {PLAYBACK_RATES.map((r) => (
                    <option key={r} value={r}>
                      {r}x
                    </option>
                  ))}
                </select>

                {/* Seletor de Voz PT-BR (quando não usando MP3 neural) */}
                {!hasNeuralAudio && ptVoices.length > 0 && (
                  <select
                    aria-label="Voz da narração"
                    value={selectedVoice?.voiceURI ?? ''}
                    onChange={(e) => onUpdatePrefs({ voiceURI: e.target.value })}
                    className="hidden sm:block max-w-[175px] bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-2 py-1 text-xs font-medium truncate focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    {ptVoices.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>
                        {v.name.replace(/Microsoft |Google /gi, '')}
                      </option>
                    ))}
                  </select>
                )}

                {/* Mute */}
                <button
                  type="button"
                  onClick={() => onUpdatePrefs({ muted: !prefs.muted })}
                  title={prefs.muted ? 'Ativar áudio' : 'Silenciar (modo visual)'}
                  className={`p-1.5 rounded-lg transition ${
                    prefs.muted
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {prefs.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Legendas */}
                <button
                  type="button"
                  onClick={() => onUpdatePrefs({ captionsEnabled: !prefs.captionsEnabled })}
                  title={prefs.captionsEnabled ? 'Ocultar legendas' : 'Mostrar legendas'}
                  className={`p-1.5 rounded-lg transition ${
                    prefs.captionsEnabled
                      ? 'bg-blue-600/30 text-blue-300'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Subtitles className="w-4 h-4" />
                </button>

                {/* Autoplay Próxima */}
                {hasNextLesson && (
                  <button
                    type="button"
                    onClick={() => onUpdatePrefs({ autoplayNext: !prefs.autoplayNext })}
                    title="Autoplay da próxima aula ao concluir"
                    className={`hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition ${
                      prefs.autoplayNext
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    Autoplay {prefs.autoplayNext ? 'ON' : 'OFF'}
                  </button>
                )}

                {/* Tela cheia */}
                <button
                  type="button"
                  onClick={() => void handleToggleFullscreen()}
                  title={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PAINEL INFERIOR: CAPÍTULOS | ROTEIRO IA | HÍBRIDO ==================== */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDrawerTab('chapters')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                drawerTab === 'chapters'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <ListVideo className="w-3.5 h-3.5" />
              Capítulos ({deck.slides.length})
            </button>
            <button
              type="button"
              onClick={() => setDrawerTab('script')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                drawerTab === 'script'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Transcrição / Roteiro IA
            </button>
            <button
              type="button"
              onClick={() => setDrawerTab('hybrid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                drawerTab === 'hybrid'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              Edge TTS & Vídeo MP4/YouTube
            </button>
          </div>

          {drawerTab === 'script' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void handleCopyScript()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-400 text-xs font-semibold text-slate-700"
              >
                <Clipboard className="w-3.5 h-3.5" />
                {copiedScript ? 'Copiado!' : 'Copiar Roteiro'}
              </button>
              <button
                type="button"
                onClick={handleDownloadScript}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar .md
              </button>
            </div>
          )}
        </div>

        {/* Sub-aba 1: Capítulos */}
        {drawerTab === 'chapters' && (
          <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
            {deck.slides.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSourceMode('ai_interactive');
                    goToSlide(idx, true);
                  }}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition ${
                    active ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-blue-600 text-white'
                          : idx < slideIndex
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{s.title}</div>
                      <div className="text-[11px] text-slate-500">{s.badge}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-[11px] font-semibold text-slate-500 tabular-nums">
                    <span>{formatDurationMMSS(chapterOffsets[idx] ?? 0)}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                      {formatDurationMMSS(s.estimatedSeconds)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Sub-aba 2: Transcrição / Roteiro IA */}
        {drawerTab === 'script' && (
          <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
            {deck.slides.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    setSourceMode('ai_interactive');
                    goToSlide(idx, true);
                  }}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    active
                      ? 'bg-blue-50 border-blue-300 shadow-sm'
                      : 'bg-slate-50/60 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-900">
                      Cena {idx + 1} • {s.title}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                      {formatDurationMMSS(chapterOffsets[idx] ?? 0)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{s.narration}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Sub-aba 3: Híbrido (Edge TTS gratuito + Link MP4 / YouTube) */}
        {drawerTab === 'hybrid' && (
          <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Vincular YouTube / MP4 / Drive */}
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-rose-600" />
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Vincular Vídeo Externo (YouTube / MP4 / Drive)
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Se você gerou ou subiu um vídeo para este tópico (NotebookLM, YouTube não listado,
                Google Drive ou Supabase Storage MP4), cole o link abaixo para assistir aqui dentro:
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={customUrlDraft}
                  onChange={(e) => setCustomUrlDraft(e.target.value)}
                  placeholder="https://youtube.com/watch?v=... ou https://.../aula.mp4"
                  className="flex-1 text-xs border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={handleSaveCustomUrl}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0"
                >
                  {urlSavedFeedback ? 'Salvo!' : 'Salvar Link'}
                </button>
                {progress.customVideoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomUrlDraft('');
                      onSetCustomVideoUrl('');
                      setSourceMode('ai_interactive');
                    }}
                    title="Remover vídeo vinculado"
                    className="p-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Gerador gratuito de Áudio Neural Edge TTS */}
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2.5">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-700" />
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                  Voz Neural Gratuita (Microsoft Edge TTS)
                </h4>
              </div>
              <p className="text-xs text-emerald-900/80 leading-relaxed">
                Quer substituir a voz padrão do navegador pela voz neural{' '}
                <strong>pt-BR-AntonioNeural</strong> (100% gratuita, sem chave de API)? Rode no
                terminal do projeto:
              </p>
              <div className="flex items-center justify-between gap-2 bg-slate-900 text-emerald-300 rounded-lg px-3 py-2 font-mono text-[11px] overflow-x-auto">
                <code className="whitespace-nowrap">{edgeTtsCmd}</code>
                <button
                  type="button"
                  onClick={() => void handleCopyCmd()}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white font-sans text-[11px] font-bold shrink-0"
                >
                  {copiedCmd ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
              <p className="text-[11px] text-emerald-800">
                Pré-requisito único: <code className="font-mono">pip install edge-tts</code>. Para
                gerar todas as 87 aulas de uma vez, rode sem <code className="font-mono">--item</code>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * COMPONENTE VISUAL DE CADA TIPO DE SLIDE NO PALCO 16:9
 * ========================================================================== */

interface SlideCanvasProps {
  slide: VideoLessonSlide;
  discipline: string;
  accentHex: string;
  activeBulletIdx: number;
  revealQuestionAnswer: boolean;
  onToggleRevealAnswer: () => void;
}

function SlideCanvas({
  slide,
  discipline,
  accentHex,
  activeBulletIdx,
  revealQuestionAnswer,
  onToggleRevealAnswer,
}: SlideCanvasProps) {
  // 1. CAPA / INTRODUÇÃO
  if (slide.kind === 'intro') {
    return (
      <div className="max-w-3xl mx-auto w-full space-y-4 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Videoaula Preparatória • Concurso TAE UFMS 2026
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
          <AcronymText text={slide.title} discipline={discipline} tone="dark" />
        </h2>

        {slide.leadParagraph && (
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            <AcronymText text={slide.leadParagraph} discipline={discipline} tone="dark" />
          </p>
        )}

        {slide.keywords && slide.keywords.length > 0 && (
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-2">
            {slide.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/10 text-slate-100 border border-white/10"
              >
                # <AcronymText text={kw} discipline={discipline} tone="dark" />
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 2. TABELA COMPARATIVA
  if (slide.kind === 'table' && slide.table) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-3">
        <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug">
          <AcronymText text={slide.title} discipline={discipline} tone="dark" />
        </h3>
        <div className="overflow-x-auto rounded-xl border border-white/15 bg-slate-900/80 shadow-lg">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr style={{ backgroundColor: `${accentHex}40` }}>
                {slide.table.headers.map((h, i) => (
                  <th
                    key={i}
                    className="px-3 py-2.5 font-extrabold text-white border-b border-white/15"
                  >
                    <AcronymText text={h} discipline={discipline} tone="dark" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {slide.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/5 transition">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 align-top ${
                        cIdx === 0 ? 'font-bold text-white' : 'text-slate-200'
                      }`}
                    >
                      <AcronymText text={cell} discipline={discipline} tone="dark" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 3. MAPA MENTAL VISUAL
  if (slide.kind === 'mindmap' && slide.mindMapBranches) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-3.5">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-violet-400 shrink-0" />
          <div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-tight">
              <AcronymText text={slide.title} discipline={discipline} tone="dark" />
            </h3>
            {slide.subtitle && (
              <p className="text-xs text-slate-400">
                <AcronymText text={slide.subtitle} discipline={discipline} tone="dark" />
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {slide.mindMapBranches.map((branch, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-900/85 border border-white/15 p-3.5 space-y-2"
              style={{ borderTopWidth: 3, borderTopColor: accentHex }}
            >
              <div className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-2">
                <span
                  className="w-5 h-5 rounded-md text-[11px] font-black text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: accentHex }}
                >
                  {idx + 1}
                </span>
                <span className="leading-snug">
                  <AcronymText text={branch.title} discipline={discipline} tone="dark" />
                </span>
              </div>
              {branch.children.length > 0 && (
                <ul className="space-y-1 pl-7">
                  {branch.children.map((child, cIdx) => (
                    <li
                      key={cIdx}
                      className="text-xs text-slate-300 leading-snug list-disc marker:text-slate-500"
                    >
                      <AcronymText text={child} discipline={discipline} tone="dark" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. ALERTA DE PROVA / PEGADINHAS FAPEC
  if (slide.kind === 'callout' && slide.traps) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg sm:text-2xl font-extrabold text-amber-300 leading-tight">
              <AcronymText text={slide.title} discipline={discipline} tone="dark" />
            </h3>
            {slide.subtitle && (
              <p className="text-xs text-amber-100/75">
                <AcronymText text={slide.subtitle} discipline={discipline} tone="dark" />
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2.5">
          {slide.traps.map((trap, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 rounded-xl bg-amber-950/40 border border-amber-500/30"
            >
              <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                !
              </span>
              <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
                <AcronymText text={trap} discipline={discipline} tone="dark" />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. QUESTÃO COMENTADA NA PRÁTICA
  if (slide.kind === 'question' && slide.questionPreview) {
    const q = slide.questionPreview;
    return (
      <div className="w-full max-w-4xl mx-auto space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-xl font-extrabold text-white">
            <AcronymText text={slide.title} discipline={discipline} tone="dark" />
          </h3>
          <button
            type="button"
            onClick={onToggleRevealAnswer}
            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-emerald-300 border border-emerald-400/30 transition"
          >
            {revealQuestionAnswer ? 'Ocultar Gabarito' : 'Revelar Gabarito'}
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-white/15">
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
            <AcronymText text={q.statement} discipline={discipline} tone="dark" />
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {q.options.map((opt) => {
            const isCorrect = opt.key === q.correctOption;
            const highlight = revealQuestionAnswer && isCorrect;
            return (
              <div
                key={opt.key}
                className={`flex items-start gap-2 p-2.5 rounded-xl border text-xs transition ${
                  highlight
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-50 ring-1 ring-emerald-400'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md font-black flex items-center justify-center shrink-0 ${
                    highlight ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="leading-snug">
                  <AcronymText text={opt.text} discipline={discipline} tone="dark" />
                </span>
              </div>
            );
          })}
        </div>

        {revealQuestionAnswer && (
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-100 leading-relaxed">
            <strong className="text-emerald-300">Gabarito {q.correctOption}: </strong>
            <AcronymText text={q.explanation} discipline={discipline} tone="dark" />
          </div>
        )}
      </div>
    );
  }

  // 6. CONCEITO-CHAVE OU RECAP (FECHAMENTO)
  const isRecap = slide.kind === 'recap';
  return (
    <div className="w-full max-w-4xl mx-auto space-y-3.5">
      <div>
        <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-tight">
          <AcronymText text={slide.title} discipline={discipline} tone="dark" />
        </h3>
        {slide.subtitle && (
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            <AcronymText text={slide.subtitle} discipline={discipline} tone="dark" />
          </p>
        )}
      </div>

      {slide.leadParagraph && (
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-white/5 border border-white/10 rounded-xl px-4 py-2.5">
          <AcronymText text={slide.leadParagraph} discipline={discipline} tone="dark" />
        </p>
      )}

      {slide.bullets && slide.bullets.length > 0 && (
        <div className="space-y-2">
          {slide.bullets.map((b, idx) => {
            const isHighlighted = activeBulletIdx === idx;
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-white/15 border-white/40 shadow-md scale-[1.01]'
                    : 'bg-slate-900/75 border-white/10'
                }`}
              >
                <span
                  className="w-6 h-6 rounded-lg text-xs font-black text-white flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    backgroundColor: isRecap ? '#10B981' : accentHex,
                  }}
                >
                  {isRecap ? '✓' : idx + 1}
                </span>
                <div className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                  {b.lead && (
                    <strong className="text-white font-bold">
                      <AcronymText text={b.lead} discipline={discipline} tone="dark" />:{' '}
                    </strong>
                  )}
                  <span className="text-slate-200">
                    <AcronymText text={b.text} discipline={discipline} tone="dark" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
