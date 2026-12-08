export type ResolvedExternalVideo =
  | { kind: 'youtube'; embedUrl: string; originalUrl: string }
  | { kind: 'drive'; embedUrl: string; originalUrl: string }
  | { kind: 'direct'; videoUrl: string; originalUrl: string }
  | { kind: 'iframe'; embedUrl: string; originalUrl: string };

/**
 * Resolve links do YouTube, Google Drive, MP4/WebM direto ou iframe compatível
 * para reprodução híbrida dentro do player de videoaulas.
 */
export function resolveExternalVideoUrl(rawUrl?: string | null): ResolvedExternalVideo | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Caminho local dentro de public/ (ex.: /videoaulas/mp4/esp-01-1.mp4)
  if (trimmed.startsWith('/')) {
    return { kind: 'direct', videoUrl: trimmed, originalUrl: trimmed };
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '').toLowerCase();

  // YouTube (youtube.com/watch?v=, youtu.be/, youtube.com/embed/, youtube.com/shorts/)
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtu.be') {
    let videoId = '';
    if (host === 'youtu.be') {
      videoId = url.pathname.replace(/^\//, '').split('/')[0] ?? '';
    } else if (url.pathname.startsWith('/embed/')) {
      videoId = url.pathname.split('/')[2] ?? '';
    } else if (url.pathname.startsWith('/shorts/')) {
      videoId = url.pathname.split('/')[2] ?? '';
    } else {
      videoId = url.searchParams.get('v') ?? '';
    }

    if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        kind: 'youtube',
        embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
        originalUrl: trimmed,
      };
    }
  }

  // Google Drive (/file/d/<id>/view)
  if (host === 'drive.google.com') {
    const match = url.pathname.match(/\/file\/d\/([^/]+)/);
    if (match?.[1]) {
      return {
        kind: 'drive',
        embedUrl: `https://drive.google.com/file/d/${match[1]}/preview`,
        originalUrl: trimmed,
      };
    }
  }

  // Arquivo direto MP4 / WebM / OGG / M3U8 (Supabase Storage, Cloudflare R2, etc.)
  const lowerPath = url.pathname.toLowerCase();
  if (
    lowerPath.endsWith('.mp4') ||
    lowerPath.endsWith('.webm') ||
    lowerPath.endsWith('.ogg') ||
    lowerPath.endsWith('.m4v') ||
    lowerPath.includes('/storage/v1/object/')
  ) {
    return {
      kind: 'direct',
      videoUrl: trimmed,
      originalUrl: trimmed,
    };
  }

  return {
    kind: 'iframe',
    embedUrl: trimmed,
    originalUrl: trimmed,
  };
}
