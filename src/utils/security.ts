const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const UNSAFE_PATH_CHARS = /[\s"'<>`\\]/;

/**
 * TMDB image paths must be root-relative and must not be able to escape the
 * configured image host (no protocol, no protocol-relative URLs, no traversal).
 */
export function sanitizeTmdbImagePath(
  path: string | null | undefined
): string | null {
  if (!path) return null;
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  if (path.includes('..')) return null;
  if (UNSAFE_PATH_CHARS.test(path)) return null;
  return path;
}

/**
 * Builds a YouTube watch URL only for well-formed video IDs. Anything else
 * (empty, javascript:, data:, arbitrary URLs) returns null and must not be
 * rendered as a link.
 */
export function getYouTubeWatchUrl(
  videoKey: string | null | undefined
): string | null {
  if (!videoKey || !YOUTUBE_VIDEO_ID_PATTERN.test(videoKey)) return null;
  return `https://www.youtube.com/watch?v=${videoKey}`;
}
