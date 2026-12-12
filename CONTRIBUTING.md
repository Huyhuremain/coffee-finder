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
| `src/context` | App-wide state: cafes, favorites, location, distance unit, site settings, toasts |
| `src/hooks/useFormat.ts` | Formats numbers, prices, times and distances for the current language |
| `src/i18n` | Language setup; translations are in `i18n/locales` |
| `src/data/cities.ts` | Cities with their coordinates, time zone and currency |
| `src/services` | `CafeRepository` interface and its browser-storage implementation |
| `src/data/mockCafes.ts` | The 27 fictional cafes |
| `src/utils` | Pure functions: distance, filtering, formatting, ranking, opening hours, text |
| `src/types` | Shared types |
| `src/test` | Tests |

Routes are defined in `src/App.tsx`.

## Adding a language

1. Copy `src/i18n/locales/en.json` to a file named after the language code, such as `es.json`, and translate the values. Keep the keys and the `{{placeholders}}`.
2. Use the plural endings your language needs: `_one` and `_other` for Spanish, only `_other` for Japanese, all six for Arabic.
3. Run `npm test`. It reports missing keys and placeholders.

The language then appears in the menu, and right-to-left languages switch the layout automatically. If a city has a different name in your language, add it to `localNames` in `src/data/cities.ts`.

## Adding a city

Add it to `src/data/cities.ts`. The filters, admin area, opening hours and prices pick it up from there. The first city in the list is the default location.

## Writing interface code

- Do not write visible text in components. Add it to **every** file in `src/i18n/locales` and use `t('...')`.
- Format numbers, prices, times and distances with `useFormat()`.
- Use direction-neutral classes: `ms-2`, `pe-4`, `start-3`, `text-start` instead of `ml-2`, `pr-4`, `left-3`, `text-left`.

## How data flows

1. On load, `CafeDataProvider` calls `cafeRepository.getCafes()` and keeps **all** cafes in memory.
2. Pages read them through `useCafeData()`. Searching, sorting and ranking run in the browser using `src/utils`.
3. Admin edits go through the repository, which writes to `localStorage`.

These `localStorage` keys are used. Delete them to reset the app:

| Key | Contents |
|---|---|
| `coffee-finder:cafes:v2` | Edited cafe list |
| `coffee-finder:favorites` | Favorite cafe IDs |
| `coffee-finder:language` | Chosen language |
| `coffee-finder:distance-unit` | Chosen distance unit, `km` or `mi` |
| `coffee-finder:website-config:v2` | Site name, theme and home page content |

## Connecting a real backend

Replacing the repository is **not enough on its own**:

1. Implement `CafeRepository` (`src/services/CafeRepository.ts`) for your API and export it in place of the instance at the bottom of `MockCafeRepository.ts`.
2. Rewrite `CafeDataContext.tsx`. It currently downloads every cafe and never calls the repository's `searchCafes`, `getNearbyCafes`, `getTopRatedCafes` or `getTrendingCafes`.
3. Handle load failures. The context has no error state, so a failed request currently looks like an empty list.
4. Add authentication and server-side permission checks **before** enabling `/admin` in production. It is currently disabled by the `import.meta.env.DEV` check in `src/App.tsx`.

[docs/DESIGN.md](docs/DESIGN.md) proposes a database schema and a Supabase-based design. It is a suggestion; other backends are fine.

## Things to know

- To add an amenity, extend the list in `src/types/cafe.ts` and translate it under `amenities` in every language.
- Site texts edited in the admin area are shown in every language. Blank fields use the translated text.
- Theme colors are CSS overrides in `src/index.css` that beat normal Tailwind utilities. Check new color classes in all three themes.
- Keep the sample data fictional, and do not copy photos or reviews from other services.
