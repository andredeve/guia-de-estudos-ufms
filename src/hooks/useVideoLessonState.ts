import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import type {
  VideoLessonProgress,
  VideoMediaManifest,
  VideoPlayerPreferences,
} from '../types/videoLesson';

const DEFAULT_PREFS: VideoPlayerPreferences = {
  rate: 1.0,
  voiceURI: '',
  captionsEnabled: true,
  autoplayNext: true,
  muted: false,
  sourceMode: 'ai_interactive',
};

const EMPTY_PROGRESS: VideoLessonProgress = {
  watched: false,
  lastSlideIndex: 0,
  maxSlideReached: 0,
};

const SYNC_EVENT = 'ufms_video_lessons_state_changed';

function progressStorageKey(userId: string) {
  return `ufms_503_video_lessons_progress_${userId}`;
}

function prefsStorageKey(userId: string) {
  return `ufms_503_video_lessons_prefs_${userId}`;
}

function readProgressMap(userId: string): Record<string, VideoLessonProgress> {
  try {
    const raw = window.localStorage.getItem(progressStorageKey(userId));
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, VideoLessonProgress>;
  } catch {
    return {};
  }
}

function writeProgressMap(userId: string, map: Record<string, VideoLessonProgress>) {
  try {
    window.localStorage.setItem(progressStorageKey(userId), JSON.stringify(map));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // ignora quota excedida
  }
}

function readPrefs(userId: string): VideoPlayerPreferences {
  try {
    const raw = window.localStorage.getItem(prefsStorageKey(userId));
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<VideoPlayerPreferences>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

function writePrefs(userId: string, prefs: VideoPlayerPreferences) {
  try {
    window.localStorage.setItem(prefsStorageKey(userId), JSON.stringify(prefs));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // ignora quota excedida
  }
}

/**
 * Carrega o manifesto opcional gerado localmente em `public/videoaulas/manifest.json`
 * contendo os caminhos de áudios neurais (Edge TTS) e/ou vídeos MP4/YouTube por tópico.
 */
export function useVideoMediaManifest() {
  return useQuery<VideoMediaManifest>({
    queryKey: ['video_media_manifest'],
    staleTime: 1000 * 60 * 10,
    retry: false,
    queryFn: async () => {
      try {
        const res = await fetch('/videoaulas/manifest.json', { cache: 'no-store' });
        if (!res.ok) return {};
        const data = (await res.json()) as unknown;
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          return data as VideoMediaManifest;
        }
        return {};
      } catch {
        return {};
      }
    },
  });
}

/** Gerencia progresso de todas as videoaulas (assistidas, último slide, URL personalizada) */
export function useVideoLessonsProgress() {
  const { user } = useAuth();
  const userId = user?.id ?? 'anonymous';

  const [progressMap, setProgressMap] = useState<Record<string, VideoLessonProgress>>(() =>
    readProgressMap(userId),
  );
  const [prefs, setPrefs] = useState<VideoPlayerPreferences>(() => readPrefs(userId));

  useEffect(() => {
    setProgressMap(readProgressMap(userId));
    setPrefs(readPrefs(userId));

    const handleSync = () => {
      setProgressMap(readProgressMap(userId));
      setPrefs(readPrefs(userId));
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [userId]);

  const getLessonProgress = useCallback(
    (itemId: string): VideoLessonProgress => progressMap[itemId] ?? EMPTY_PROGRESS,
    [progressMap],
  );

  const updateLessonProgress = useCallback(
    (itemId: string, patch: Partial<VideoLessonProgress>) => {
      const all = readProgressMap(userId);
      const prev = all[itemId] ?? EMPTY_PROGRESS;
      const next: VideoLessonProgress = {
        ...prev,
        ...patch,
        maxSlideReached: Math.max(
          prev.maxSlideReached,
          patch.maxSlideReached ?? patch.lastSlideIndex ?? prev.maxSlideReached,
        ),
        updatedAt: new Date().toISOString(),
      };
      all[itemId] = next;
      writeProgressMap(userId, all);
      setProgressMap({ ...all });
    },
    [userId],
  );

  const toggleWatched = useCallback(
    (itemId: string, explicitValue?: boolean) => {
      const all = readProgressMap(userId);
      const prev = all[itemId] ?? EMPTY_PROGRESS;
      const nextWatched = explicitValue !== undefined ? explicitValue : !prev.watched;
      all[itemId] = {
        ...prev,
        watched: nextWatched,
        updatedAt: new Date().toISOString(),
      };
      writeProgressMap(userId, all);
      setProgressMap({ ...all });
    },
    [userId],
  );

  const setCustomVideoUrl = useCallback(
    (itemId: string, url: string) => {
      const all = readProgressMap(userId);
      const prev = all[itemId] ?? EMPTY_PROGRESS;
      all[itemId] = {
        ...prev,
        customVideoUrl: url.trim() || undefined,
        updatedAt: new Date().toISOString(),
      };
      writeProgressMap(userId, all);
      setProgressMap({ ...all });
    },
    [userId],
  );

  const updatePrefs = useCallback(
    (patch: Partial<VideoPlayerPreferences>) => {
      const current = readPrefs(userId);
      const next = { ...current, ...patch };
      writePrefs(userId, next);
      setPrefs(next);
    },
    [userId],
  );

  const watchedCount = Object.values(progressMap).filter((p) => p.watched).length;

  return {
    progressMap,
    watchedCount,
    prefs,
    getLessonProgress,
    updateLessonProgress,
    toggleWatched,
    setCustomVideoUrl,
    updatePrefs,
  };
}
