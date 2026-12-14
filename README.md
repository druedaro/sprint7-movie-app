# 🎬 MovieApp - Movies & Series Explorer

![Demo](./assets/demo.gif)

A modern and optimized web application for exploring movies and series using **React 19**, **TypeScript**, **Vite**, and **TMDB API** with secure authentication via **Supabase**.

---

## Table of Contents

- [Description](#description)
- [Features](#features)
- [Tech-Stack](#tech-stack)
- [Installation](#installation)
- [Available-Scripts](#available-scripts)
- [Testing](#testing)
- [Project-Structure](#project-structure)
- [Best-Practices](#best-practices)
- [Deployment](#deployment)

---

## Description

**MovieApp** is a modern movie content exploration application that integrates:

- ✅ **React 19** with TypeScript in strict mode
- ✅ **Native Fetch API** (no external HTTP dependencies)
- ✅ **Supabase** for authentication
- ✅ **TMDB API** for movie/series data
- ✅ **Tailwind CSS** for responsive design
- ✅ **Vitest** for automated testing

### Project Philosophy

1. **Clean Code:** Simple, maintainable code without over-engineering
2. **Performance First:** Optimized for production (141 KB gzipped)
3. **Zero Over-engineering:** Only necessary dependencies
4. **Type Safety:** TypeScript strict mode with generics
5. **Modern Standards:** Fetch API, ESM, Vite

---

## Features

### 🔐 Authentication
- ✅ Login/Register with Supabase
- ✅ Protected routes
- ✅ Persistent session
- ✅ Automatic redirection
- ✅ React Hook Form + Zod validation
- ✅ Real-time form validation

### 🎬 Content Exploration
- ✅ Popular movies catalog
- ✅ Popular series catalog
- ✅ Complete details (synopsis, cast, videos)
- ✅ Actor information and filmography
- ✅ Embedded YouTube trailers

### 🔍 Search & Filters
- ✅ Real-time search
- ✅ Genre filters
- ✅ Year filters

### ♾️ Advanced UX
- ✅ Infinite scroll (IntersectionObserver)
- ✅ Lazy loading images
- ✅ Bidirectional navigation (movies ↔ actors)
- ✅ Responsive design (mobile-first)

### 🧪 Testing
- ✅ 8 core tests (Moscow Method)
- ✅ Real behavior testing (mocks only fetchAPI)

---

## 🛠️ Tech Stack

### Frontend & Core
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

### Backend & Services
![Supabase](https://img.shields.io/badge/Supabase-2.47-3ECF8E?style=flat&logo=supabase&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-API-01D277?style=flat&logo=themoviedatabase&logoColor=white)

### Forms & Routing
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7.64-EC5990?style=flat&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4.1-3E67B1?style=flat&logo=zod&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.9-CA4245?style=flat&logo=reactrouter&logoColor=white)

### Testing & Quality
![Vitest](https://img.shields.io/badge/Vitest-3.2-6E9F18?style=flat&logo=vitest&logoColor=white)
![Testing Library](https://img.shields.io/badge/Testing_Library-React-E33332?style=flat&logo=testinglibrary&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?style=flat&logo=eslint&logoColor=white)

---

## Installation

#
```bash
# Clone the repository
git clone <https://github.com/druedaro/sprint7-movie-app.git>
cd sprint7

# Install dependencies (396 optimized packages)
npm install

# Configure environment variables
cp .env.local .env

# Edit .env with your credentials
```

---

## Configuration

### Environment Variables

Create a \`.env\` file in the project root:

#
```env
# Supabase (Authentication)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# TMDB (server-side only: Vercel Edge Function / local Vite proxy)
TMDB_API_KEY=your_tmdb_api_key
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

### Getting Credentials

**Supabase:**
1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy URL and anon key from Settings → API

**TMDB:**
1. Create account at [themoviedb.org](https://www.themoviedb.org)
2. Go to Settings → API → Request API Key
3. Copy API Key

---

## Available-Scripts

#
```bash
# Development
npm run dev          # Start server at http://localhost:5173

# Build
npm run build        # Compile TypeScript + production build
npm run seo:lint     # Audit the generated dist/ HTML (run after build)

# Testing
npm test             # Run tests with Vitest
```

The SEO workflow runs `seo-lint` on every push and pull request to `develop` and `main`. It checks static HTML and basic metadata, structure, sitemap/robots, structured data, and selected GEO signals; it does not render the React app or provide a complete SEO/AEO audit.

---

## Testing

**11 Core Tests (Moscow Method):**
- ✅ Media List - Success & Failure Cases (5 tests)
- ✅ Search - Success & Failure Cases (3 tests)
- ✅ Real hook behavior with mocked fetchAPI
- ✅ Auth - Success & Failure Cases (3 tests)

---


## Project-Structure

```
src/
├── App.tsx
├── main.tsx
├── index.css
├── setupTests.ts
│
├── api/
│   └── apiClient.ts          
│
├── auth/
│   ├── AuthContext.tsx    
│   └── AuthProvider.tsx     
│
├── components/
│   ├── atoms/               
│   │   ├── Button.tsx       
│   │   ├── FormInput.tsx
│   │   └── Input.tsx      
│   ├── molecules/          
│   │   ├── CastCard.tsx      
│   │   ├── FilterPanel.tsx   
│   │   ├── MovieCard.tsx  
│   │   ├── SearchBar.tsx    
│   │   └── SeriesCard.tsx  
│   ├── organisms/           
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   └── templates/          
│       ├── MediaDetailsPage.tsx
│       └── MediaListPage.tsx
│
├── config/
│   ├── supabase.ts        
│   └── tmdb.ts             
│
├── hooks/             
│   ├── useAuth.ts        
│   ├── useGenres.ts        
│   ├── useInfiniteScroll.ts 
│   ├── useMediaDetails.ts
│   ├── useMediaList.ts   
│   ├── usePersonDetails.ts  
│   ├── useScrollToTop.ts 
│   └── useSearch.ts      
│
├── pages/                 
│   ├── ActorDetailsPage.tsx
│   ├── AuthPage.tsx
│   ├── MovieDetailsPage.tsx
│   ├── MoviesPage.tsx
│   ├── SeriesDetailsPage.tsx
│   ├── SeriesPage.tsx
│   └── WelcomePage.tsx
│
├── routes/
│   ├── paths.ts            
│   └── ProtectedRoute.tsx  
│
├── schemas/
│   └── authSchema.ts       
│
├── services/             
│   ├── movieService.ts     
│   ├── seriesService.ts    
│   └── personService.ts    
│
├── types/                 
│   ├── domain.ts          
│   └── common.ts           
│
└── utils/
    ├── formatters.ts       
    └── tests/
        ├── app.moscow.test.ts
        ├── auth.moscow.test.ts
        └── __mocks__/
            └── apiMocks.ts
```

---

## Best-Practices

### Code Quality
- ✅ TypeScript strict mode with generics
- ✅ ESLint configured
- ✅ Custom hooks for reusable logic
- ✅ Atomic Design pattern
- ✅ Centralized configuration
- ✅ DRY principle (generic templates)
- ✅ React Hook Form for form management
- ✅ Zod schemas for validation
- ✅ Clean code without comments

### Performance
- ✅ Lazy loading images
- ✅ Infinite scroll with IntersectionObserver
- ✅ Native Fetch API
- ✅ Optimized bundle (141 KB gzipped)

### UX/UI
- ✅ Responsive design (mobile-first)
- ✅ Loading states
- ✅ Error handling with user-friendly messages
- ✅ Semantic HTML

### Testing
- ✅ 8 core tests (Moscow Method) + 3 auth tests
- ✅ Real hook behavior testing
- ✅ Vitest + Testing Library

---

## Security

### Security headers (Vercel)

`vercel.json` applies a strict Content-Security-Policy plus `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` and HSTS to every route. The SPA rewrite is kept intact. The policy only allows the origins the app actually uses:

- `script-src 'self'` — no `unsafe-inline` and no `unsafe-eval`
- `connect-src` — Supabase REST/Auth/Realtime; TMDB goes through the same-origin `/api/tmdb` proxy
- `img-src` — `image.tmdb.org`, local assets and `data:`
- `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, `frame-src 'none'`

These headers are applied by Vercel. `npm run dev` uses the Vite dev server, which does **not** read `vercel.json`, so a strict CSP is intentionally not enforced in development (Vite needs inline/eval for HMR). To test the production headers locally, use `npx vercel dev` and inspect the response headers.

If Vercel Analytics, Speed Insights or the preview toolbar are enabled, extend `script-src`/`connect-src` with their origins. Never add `'unsafe-inline'` or `'unsafe-eval'` to `script-src` as a shortcut.

### URL and content sanitization

- TMDB image paths are validated in `src/utils/security.ts`. Relative paths, protocol-relative URLs, traversal and unsafe characters are rejected and fall back to `/placeholder.svg`; images are rendered with `<img>` instead of CSS `url()`.
- YouTube trailer IDs are validated against the expected 11-character format before building the link. Invalid or non-HTTP(S) values are not rendered.
- TMDB requests go through `api/tmdb.ts` (Vercel Edge Function) or the equivalent Vite dev proxy. The proxy only accepts an allowlist of TMDB paths and query parameters; arbitrary URLs, redirects and unknown parameters are rejected. The TMDB key stays server-side.
- There is no `dangerouslySetInnerHTML`, `innerHTML`, `react-markdown` or LLM-rendered HTML in this app; React escapes all text by default.

### Secrets

- Only values that are safe to expose may use the `VITE_` prefix. Anything prefixed with `VITE_` is embedded in the client bundle.
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are public by design. Access control must be enforced with Row Level Security (RLS) on every exposed Supabase table; the guest session stored in `localStorage` is a UX gate only and must never be the sole protection for data.
- `.env.local` is gitignored and must stay untracked. Private keys (`service_role`, server tokens, provider API secrets) must never appear in the frontend or in `dist/`.
- `TMDB_API_KEY` must be stored **without** the `VITE_` prefix and marked as a Secret in Vercel. It is read only by the Edge Function and the local Vite dev proxy, never by the browser. Do not add `VITE_TMDB_API_KEY` to Vercel; if it already exists, remove it after deploying the proxy.

---

## Deployment

### Production Build

```bash
npm run build
```

Generates the \`dist/\` folder ready for deployment.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables in Vercel

Configure in Vercel Dashboard → Settings → Environment Variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `TMDB_API_KEY` — mark it as **Secret/Sensitive**, not Config
- `VITE_TMDB_IMAGE_BASE_URL` — `https://image.tmdb.org/t/p`

### GitHub Actions secrets

The `Keep Supabase Alive` workflow (`.github/workflows/keep-supabase-alive.yml`) pings the Supabase Auth health endpoint every two days so the free-tier project is not paused. It needs the same public anon key as the frontend:

- Repository → Settings → Secrets and variables → Actions → **New repository secret**
- Name: `SUPABASE_ANON_KEY` (the workflow also accepts `VITE_SUPABASE_ANON_KEY`)
- Value: the project anon key (`VITE_SUPABASE_ANON_KEY` in `.env.local`)

If the job fails with HTTP 401/403, the secret is missing, empty or no longer valid for the project. The workflow logs the HTTP status and Supabase response body to make this easy to spot.
