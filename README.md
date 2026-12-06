<div align="center">

# 🍳 Cook.io

**Find your next meal in seconds.** Search thousands of real recipes, filter them by diet, cuisine, calories, or cooking time, and save the ones you love.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

**[Live Demo](https://cook.billalbenz.com)** · **[Repository](https://github.com/billalben/cook.io-recipe-next)** · **[Run it locally](#getting-started)**

![Cook.io home page](docs/screenshots/home.jpg)

</div>

---

## What is Cook.io?

Cook.io is a recipe discovery website. You type what you feel like eating — _"chicken"_, _"pasta"_, _"vegan breakfast"_ — and it shows you matching recipes with photos, cooking time, calories, and the full ingredient list. If you have dietary needs, you can narrow results down to things like **gluten-free**, **keto**, **low-sodium**, or a specific cuisine. Recipes you like can be bookmarked and found later on the **Saved** page.

It works on phones, tablets, and desktops, and has both a light and a dark theme.

The recipe data comes from the [Edamam Recipe API](https://developer.edamam.com/edamam-recipe-api), which indexes recipes from thousands of food sites (BBC Good Food, Serious Eats, and many more). Cook.io doesn't host recipes itself — it gives you a fast, clean way to search and browse them, and links back to the original source.

## Screenshots

| Home (light)                                         | Home (dark)                                              |
| ---------------------------------------------------- | -------------------------------------------------------- |
| ![Home page, light theme](docs/screenshots/home.jpg) | ![Home page, dark theme](docs/screenshots/home-dark.jpg) |

| Search & filters                                                   | Recipe details                                                                    |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| ![Recipe search with filter sidebar](docs/screenshots/recipes.jpg) | ![Recipe detail page with ingredients and nutrition](docs/screenshots/detail.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile.jpg" alt="Mobile home page with bottom navigation" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-dark.jpg" alt="Mobile recipe detail page, dark theme" width="260" />
  <br />
  <em>Mobile layout with bottom navigation</em>
</p>

## Features

- **Search** — full-text recipe search from the home page or the filter sidebar.
- **Meal-type tabs** — browse breakfast, lunch, dinner, snack, and teatime ideas.
- **Cuisine carousels** — swipeable Asian and French recipe sections.
- **Health-preference shortcuts** — one-click links for 40+ tags (vegan, gluten-free, keto-friendly, …).
- **Detailed filtering** — cooking time, number of ingredients, calories, diet, health, meal type, dish type, and cuisine. Filters live in the URL, so any search can be bookmarked or shared.
- **Infinite scroll** — more results load automatically as you scroll.
- **Recipe pages** — ingredients, calories, cooking time, tags, and a link to the original recipe.
- **Saved recipes** — bookmark any recipe; saved items stay in your browser between visits (no account needed).
- **Light / dark theme** — follows your system setting, with a manual toggle.
- **Mobile friendly** — bottom navigation bar and a slide-out filter drawer on small screens.
- **Graceful errors** — loading skeletons, empty states, 404 pages, and friendly messages when the API is busy.

## Getting Started

Follow these steps to run Cook.io on your own computer. It takes about 5 minutes.

### 1. Install the prerequisites

- [Node.js](https://nodejs.org) **20 or later** — check with `node -v`
- [pnpm](https://pnpm.io) — the easiest way to get it is `corepack enable` (ships with Node), or `npm install -g pnpm`
- [Git](https://git-scm.com)

### 2. Get free Edamam API keys

Cook.io needs Edamam credentials to fetch recipes.

1. Create a free account on the [Edamam Developer Portal](https://developer.edamam.com/).
2. Go to **Dashboard → Applications → Create a new application** and choose **Recipe Search API**.
3. Copy the **Application ID** and **Application Key** — you'll need them in step 4.

### 3. Clone and install

```bash
git clone https://github.com/billalben/cook.io-recipe-next.git
cd cook.io-recipe-next
pnpm install
```

### 4. Add your credentials

Copy the example environment file:

```bash
cp .env.example .env
```

Then open `.env` and replace the placeholder values with your keys:

```env
EDAMAM_APP_ID=your_application_id
EDAMAM_APP_KEY=your_application_key
EDAMAM_BASE_URL=https://api.edamam.com/api/recipes/v2
```

### 5. Start the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. 🎉

### Running a production build

```bash
pnpm build
pnpm start
```

### Troubleshooting

| Problem                                                 | Fix                                                                                                               |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `Invalid server environment: EDAMAM_APP_ID is required` | The `.env` file is missing or the keys are empty. Make sure `.env` is in the project root and restart `pnpm dev`. |
| "Too many requests" message in the app                  | The free Edamam plan has a per-minute request limit. Wait a minute and try again.                                 |
| Port 3000 is already in use                             | Run on another port: `pnpm dev --port 3100`.                                                                      |

## Environment Variables

| Variable               | Required | Description                                                                                                           |
| ---------------------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `EDAMAM_APP_ID`        | Yes      | Your Edamam application ID                                                                                            |
| `EDAMAM_APP_KEY`       | Yes      | Your Edamam application key                                                                                           |
| `EDAMAM_BASE_URL`      | No       | Edamam Recipe API base URL. Defaults to `https://api.edamam.com/api/recipes/v2`                                       |
| `NEXT_PUBLIC_SITE_URL` | No       | Public URL of your deployment, used for SEO metadata, the sitemap, and social previews. Defaults to the live demo URL |

All Edamam variables are read **only on the server** — they are never sent to the browser.

## Available Scripts

| Command             | Description                                 |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Start the development server                |
| `pnpm build`        | Create a production build                   |
| `pnpm start`        | Run the production build                    |
| `pnpm lint`         | Run ESLint                                  |
| `pnpm lint:fix`     | Run ESLint with auto-fix                    |
| `pnpm typecheck`    | Generate route types and run `tsc --noEmit` |
| `pnpm format`       | Format the codebase with Prettier           |
| `pnpm format:check` | Check formatting (for CI)                   |

## Tech Stack

| Category   | Technology                                                                       |
| ---------- | -------------------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router, Server Components, Route Handlers) |
| UI         | [React 19](https://react.dev)                                                    |
| Language   | [TypeScript 5](https://www.typescriptlang.org) (strict mode)                     |
| Styling    | [Tailwind CSS v4](https://tailwindcss.com) (CSS-first `@theme` tokens)           |
| Validation | [Zod v4](https://zod.dev)                                                        |
| Icons      | [lucide-react](https://lucide.dev)                                               |
| Tooling    | ESLint 9 (flat config), Prettier, pnpm                                           |

## How It Works

```
Browser ──▶ /api/recipes[/:id]  ──▶  lib/edamam.ts  ──▶  Edamam Recipe API
             (Route Handlers)          (fetch + Zod)      (credentials server-side)
```

The browser never talks to Edamam directly. Next.js Route Handlers under `app/api/recipes` proxy every request, attach the API credentials, validate the upstream response, and return cleaned-up JSON. Pagination links returned by Edamam are rewritten into internal `/api/recipes` URLs, so `app_id` / `app_key` never leak into the browser.

## Project Structure

```
app/
  api/recipes/route.ts          # Recipe list proxy (search, filters, pagination)
  api/recipes/[id]/route.ts     # Recipe detail proxy
  detail/[id]/                  # Server-rendered recipe page + metadata, loading, not-found
  recipes/                      # Filterable results page with client-side infinite scroll
  saved/                        # Saved recipes page
  layout.tsx                    # Root layout: fonts, theme, header, snackbar
  page.tsx                      # Home page
  globals.css                   # Tailwind theme tokens, dark mode, animations
components/
  layout/                       # Header, footer, theme provider
  ui/                           # Generic primitives: accordion, carousel, error state, snackbar
features/
  home/                         # Home sections: hero search, meal tabs, cuisine sliders, health tags
  recipes/                      # Recipe cards and grids, infinite scroll hook, browser API client
  filters/                      # Filter definitions, validation/sanitisation, filter sidebar
  saved/                        # Saved-recipes store (localStorage), hooks, save button
lib/
  env.ts                        # Zod-validated server environment (server-only)
  edamam.ts                     # Edamam fetch layer, URL builder, error mapping, cache headers (server-only)
  api-response.ts               # Shared JSON error responses for route handlers (server-only)
  schemas.ts                    # Zod schemas and inferred types
  notify.ts                     # Snackbar notification bus
  types.ts / utils.ts / site.ts # Shared types and helpers
docs/
  screenshots/                  # Images used in this README
```

## Technical Highlights

- **Credential isolation** — Edamam keys are server-only; all client traffic goes through Route Handlers. Pagination URLs are rewritten to strip credentials before reaching the browser.
- **End-to-end input sanitisation** — `features/filters/filter-validation.ts` allowlists every filter value, caps query length, enforces single-select semantics for radio filters, validates recipe IDs, and bounds pagination tokens and request field lists.
- **Resilient upstream parsing** — Zod `safeParse` with `.loose()` objects and `.catch()` defaults tolerates Edamam schema drift, while malformed hits are silently dropped instead of breaking a page.
- **Two-layer caching** — `fetch` uses Next.js `revalidate` with a cache tag, and responses set `Cache-Control: public, s-maxage=86400, stale-while-revalidate=604800`.
- **Client-side pagination** — infinite scroll via `IntersectionObserver` with request de-duplication, merge-time deduping by recipe URI, and per-section retry handling.
- **Zero-dependency UI primitives** — the carousel (drag, swipe, arrow step, resize-aware), accordion, and snackbar are custom-built, keeping the dependency footprint minimal.
- **Strict typing throughout** — TypeScript strict mode with no `any`, API response types inferred from the Zod schemas.

## Roadmap

- Automated testing (unit and end-to-end) for the API proxy and critical user flows.
- User accounts with server-side persistence for saved recipes.
- Pagination for the saved-recipes page.
- Accessibility audit and internationalisation.

## Acknowledgements

- Recipe data provided by [Edamam](https://www.edamam.com).
- Built by [Billal Ben](https://github.com/billalben).
