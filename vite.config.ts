import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const tmdbApiKey = env.TMDB_API_KEY || env.VITE_TMDB_API_KEY;

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/tmdb': {
          target: 'https://api.themoviedb.org/3',
          changeOrigin: true,
          rewrite: (requestPath) => {
            const url = new URL(requestPath, 'http://localhost');
            const tmdbPath = url.searchParams.get('path') || '/';
            url.searchParams.delete('path');
            return `${tmdbPath}${url.search}`;
          },
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (!tmdbApiKey) return;
              const url = new URL(
                proxyReq.path || '/',
                'https://api.themoviedb.org/3'
              );
              url.searchParams.set('api_key', tmdbApiKey);
              proxyReq.path = `${url.pathname}${url.search}`;
            });
          },
        },
      },
    },
  };
});
