const PROXY_PATH = '/api/tmdb';

export async function fetchAPI<T>(
  endpoint: string,
  params: Record<string, string | number> = {}
): Promise<T> {
  try {
    const url = new URL(PROXY_PATH, window.location.origin);
    url.searchParams.set('path', endpoint);
    url.searchParams.set('language', 'en-US');

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      switch (response.status) {
        case 400:
          throw new Error('Invalid API request');
        case 401:
          throw new Error('Invalid API key or unauthorized access');
        case 404:
          throw new Error('Resource not found');
        case 429:
          throw new Error('API rate limit exceeded. Please try again later');
        case 500:
          throw new Error('Server error. Please try again later');
        default:
          throw new Error(`API error: ${response.status} ${response.statusText}`);
      }
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error. Please check your connection and try again');
  }
}
