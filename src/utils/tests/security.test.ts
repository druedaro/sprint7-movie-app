import { describe, it, expect } from 'vitest';
import {
  sanitizeTmdbImagePath,
  getYouTubeWatchUrl,
} from '../security';

describe('sanitizeTmdbImagePath', () => {
  it('accepts normal TMDB image paths', () => {
    expect(sanitizeTmdbImagePath('/abc123.jpg')).toBe('/abc123.jpg');
    expect(sanitizeTmdbImagePath('/nested/abc-123_x.jpg')).toBe(
      '/nested/abc-123_x.jpg'
    );
  });

  it('rejects missing, relative, protocol-relative and traversal paths', () => {
    expect(sanitizeTmdbImagePath(null)).toBeNull();
    expect(sanitizeTmdbImagePath('')).toBeNull();
    expect(sanitizeTmdbImagePath('abc123.jpg')).toBeNull();
    expect(sanitizeTmdbImagePath('//evil.example/x.jpg')).toBeNull();
    expect(sanitizeTmdbImagePath('/../secret.jpg')).toBeNull();
  });

  it('rejects paths with unsafe characters', () => {
    expect(sanitizeTmdbImagePath('/a b.jpg')).toBeNull();
    expect(sanitizeTmdbImagePath('/a"b.jpg')).toBeNull();
    expect(sanitizeTmdbImagePath('/a\\b.jpg')).toBeNull();
    expect(sanitizeTmdbImagePath('/<script>.jpg')).toBeNull();
  });
});

describe('getYouTubeWatchUrl', () => {
  it('builds a watch URL for valid 11-character video IDs', () => {
    expect(getYouTubeWatchUrl('dQw4w9WgXcQ')).toBe(
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    );
  });

  it('rejects empty, malformed and non-http(s) values', () => {
    expect(getYouTubeWatchUrl(null)).toBeNull();
    expect(getYouTubeWatchUrl('')).toBeNull();
    expect(getYouTubeWatchUrl('short')).toBeNull();
    expect(getYouTubeWatchUrl('dQw4w9WgXcQ&autoplay=1')).toBeNull();
    expect(getYouTubeWatchUrl('javascript:alert(1)')).toBeNull();
    expect(getYouTubeWatchUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(getYouTubeWatchUrl('https://evil.example/video')).toBeNull();
  });
});
