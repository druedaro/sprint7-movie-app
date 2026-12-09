import { sanitizeTmdbImagePath } from '../utils/security';

const TMDB_IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

if (!TMDB_IMAGE_BASE_URL) {
  throw new Error(
    'Missing TMDB image environment variable. ' +
    'Please check your .env.local file.'
  );
}

export const IMAGE_SIZES = {
  poster: {
    small: 'w185',
    medium: 'w342',
    large: 'w500',
    original: 'original',
  },
  backdrop: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original',
  },
  profile: {
    small: 'w45',
    medium: 'w185',
    large: 'h632',
    original: 'original',
  },
};


export function getImageUrl(path: string | null, size: string = 'original'): string {
  const safePath = sanitizeTmdbImagePath(path);
  if (!safePath) {
    return '/placeholder.svg';
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${safePath}`;
}



export const TMDB_ENDPOINTS = {
  popularMovies: '/movie/popular',
  topRatedMovies: '/movie/top_rated',
  upcomingMovies: '/movie/upcoming',
  movieDetails: (id: number) => `/movie/${id}`,
  movieCredits: (id: number) => `/movie/${id}/credits`,
  movieVideos: (id: number) => `/movie/${id}/videos`,
  searchMovies: '/search/movie',
  
  popularSeries: '/tv/popular',
  topRatedSeries: '/tv/top_rated',
  seriesDetails: (id: number) => `/tv/${id}`,
  seriesCredits: (id: number) => `/tv/${id}/credits`,
  seriesVideos: (id: number) => `/tv/${id}/videos`,
  searchSeries: '/search/tv',
  
  personDetails: (id: number) => `/person/${id}`,
  personMovieCredits: (id: number) => `/person/${id}/movie_credits`,
  personTvCredits: (id: number) => `/person/${id}/tv_credits`,
  
  movieGenres: '/genre/movie/list',
  tvGenres: '/genre/tv/list',
};
