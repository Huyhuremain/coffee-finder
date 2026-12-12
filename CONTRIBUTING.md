# Contributing to Coffee Finder

Issues and pull requests are welcome in English or Vietnamese.

## Workflow

1. Follow [Getting started](README.md#getting-started) to run the project.
2. Pick something from the [roadmap](ROADMAP.md) or the issues. For a large change, open an issue first so others know you are on it.
3. Fork the repository and create a branch.
4. Add a test for new logic or a bug fix.
5. Run the checks that CI runs:

   ```bash
   npm run lint
   npm test
   npm run build
   ```

6. Open a pull request saying what changed and why. Include a screenshot for visual changes.

By contributing, you agree that your work is released under the project's license, AGPL-3.0-or-later.

## Code structure

| Path | Contents |
|---|---|
| `src/pages` | One file per route; admin pages are in `pages/admin` |
| `src/components` | Shared UI: layout, cards, map, loading and empty states |
| `src/context` | App-wide state: cafes, favorites, location, site settings, toasts |
| `src/services` | `CafeRepository` interface and its browser-storage implementation |
| `src/data/mockCafes.ts` | The 27 fictional cafes |
| `src/utils` | Pure functions: distance, filtering, ranking, opening hours, text |
| `src/types` | Shared types |
| `src/test` | Tests |

Routes are defined in `src/App.tsx`.

## How data flows

1. On load, `CafeDataProvider` calls `cafeRepository.getCafes()` and keeps **all** cafes in memory.
2. Pages read them through `useCafeData()`. Searching, sorting and ranking run in the browser using `src/utils`.
3. Admin edits go through the repository, which writes to `localStorage`.

These `localStorage` keys are used. Delete them to reset the app:

| Key | Contents |
|---|---|
| `coffee-finder:cafes:v1` | Edited cafe list |
| `coffee-finder:favorites` | Favorite cafe IDs |
| `coffee-finder:website-config:v1` | Site name, theme and home page content |

## Connecting a real backend

Replacing the repository is **not enough on its own**:

1. Implement `CafeRepository` (`src/services/CafeRepository.ts`) for your API and export it in place of the instance at the bottom of `MockCafeRepository.ts`.
2. Rewrite `CafeDataContext.tsx`. It currently downloads every cafe and never calls the repository's `searchCafes`, `getNearbyCafes`, `getTopRatedCafes` or `getTrendingCafes`.
3. Handle load failures. The context has no error state, so a failed request currently looks like an empty list.
4. Add authentication and server-side permission checks **before** enabling `/admin` in production. It is currently disabled by the `import.meta.env.DEV` check in `src/App.tsx`.

[PRODUCTION_PLAN.md](PRODUCTION_PLAN.md) (Vietnamese) proposes a database schema and a Supabase-based design. It is a suggestion; other backends are fine.

## Things to know

- Cities and amenities are fixed lists in `src/types/cafe.ts`, repeated in several other files. Search for an existing value such as `Đà Nẵng` before adding one.
- Opening hours are evaluated in the `Asia/Ho_Chi_Minh` time zone (`src/utils/opening.ts`).
- Theme colors are CSS overrides in `src/index.css` that beat normal Tailwind utilities. Check new color classes in all three themes.
- Keep the sample data fictional, and do not copy photos or reviews from other services.
