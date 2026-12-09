/* global process */

export const config = { runtime: 'edge' };

const TMDB_ORIGIN = 'https://api.themoviedb.org/3';

const ALLOWED_PATHS = [
  /^\/movie\/(popular|top_rated|upcoming)$/,
  /^\/movie\/\d+$/,
  /^\/movie\/\d+\/(credits|videos)$/,
  /^\/search\/movie$/,
  /^\/tv\/(popular|top_rated)$/,
  /^\/tv\/\d+$/,
  /^\/tv\/\d+\/(credits|videos)$/,
  /^\/search\/tv$/,
  /^\/person\/\d+$/,
  /^\/person\/\d+\/(movie_credits|tv_credits)$/,
  /^\/genre\/(movie|tv)\/list$/,
];

const ALLOWED_QUERY_PARAMS = new Set(['page', 'query', 'language']);

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function isValidQueryValue(key: string, value: string): boolean {
  if (key === 'page') return /^\d{1,3}$/.test(value);
  if (key === 'language') return /^[a-z]{2}(-[A-Z]{2})?$/.test(value);
  if (key === 'query') return value.length > 0 && value.length <= 200;
  return false;
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'GET') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return json({ error: 'Service misconfigured' }, 500);
  }

  const requestUrl = new URL(request.url);
  const path = requestUrl.searchParams.get('path');

  if (!path || !ALLOWED_PATHS.some((pattern) => pattern.test(path))) {
    return json({ error: 'Invalid path' }, 400);
  }

  const targetUrl = new URL(TMDB_ORIGIN + path);

  for (const [key, value] of requestUrl.searchParams) {
    if (key === 'path') continue;
    if (!ALLOWED_QUERY_PARAMS.has(key) || !isValidQueryValue(key, value)) {
      return json({ error: `Invalid query parameter: ${key}` }, 400);
    }
    targetUrl.searchParams.set(key, value);
  }

  if (!targetUrl.searchParams.has('language')) {
    targetUrl.searchParams.set('language', 'en-US');
  }
  targetUrl.searchParams.set('api_key', apiKey);

  let upstream: Response;
  try {
    upstream = await fetch(targetUrl.toString(), {
      headers: { Accept: 'application/json' },
      redirect: 'manual',
    });
  } catch {
    return json({ error: 'Upstream request failed' }, 502);
  }

  if (upstream.status >= 300 && upstream.status < 400) {
    return json({ error: 'Upstream redirect rejected' }, 502);
  }

  const body = await upstream.text();
  return new Response(body, {
    status: upstream.status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': upstream.ok
        ? 'public, s-maxage=300, stale-while-revalidate=600'
        : 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
