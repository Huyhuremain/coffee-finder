# Coffee Finder

[![CI](https://github.com/Huyhuremain/coffee-finder/actions/workflows/ci.yml/badge.svg)](https://github.com/Huyhuremain/coffee-finder/actions/workflows/ci.yml)
[![License: AGPL v3+](https://img.shields.io/badge/License-AGPL_v3+-blue.svg)](LICENSE)

**English** · [Tiếng Việt](README.vi.md)

An open-source web app for finding coffee shops: search, filter, browse on a map and save favorites.

> **Status: working frontend demo.** There is no backend yet. The 27 cafes are fictional and changes are stored only in your browser. The project is open for anyone to fork and continue; see the [roadmap](ROADMAP.md).

![Home page](docs/images/home.png)

<details>
<summary>More screenshots</summary>

![Explore page with filters](docs/images/explore.png)
![Cafe details with map](docs/images/cafe.png)
![Admin dashboard](docs/images/admin.png)

</details>

## Features

- English by default, with Vietnamese included and [more languages easy to add](CONTRIBUTING.md#adding-a-language)
- Opening hours in each city's time zone, prices in its currency, and distances in kilometers or miles
- Search by name, district, city or address, with or without accents
- Filter by city, radius, rating and open now; sort by distance, rating or popularity
- List and map views (Leaflet + OpenStreetMap)
- Distance from your location, calculated in the browser; coordinates are never sent to an app server
- Cafe pages with opening hours, prices, amenities and a map
- Favorites saved in the browser
- Works with keyboards, screen readers, phones and right-to-left languages
- Demo admin area for editing cafes and site content (development mode only)

## Getting started

You need Node.js 22.22.2+, 24.15+ or 26+.

```bash
git clone https://github.com/Huyhuremain/coffee-finder.git
cd coffee-finder
npm ci
npm run dev
```

Open <http://localhost:5173>. The admin area is at <http://localhost:5173/admin>. No API keys or environment variables are needed.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the tests |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 3, React Router 7, i18next, Leaflet, Vitest and Testing Library.

## Before you deploy

This demo is not ready for production. If you host it anyway, note that:

- **The admin area is left out of production builds.** It has no login and only edits data in the current browser.
- **Your host must serve `index.html` for unknown paths**, otherwise opening `/explore` directly returns a 404.
- **Map tiles come from the public OpenStreetMap server.** Read its [usage policy](https://operations.osmfoundation.org/policies/tiles/) and switch to another tile provider for anything beyond light use.
- **Fonts and sample photos load from Google Fonts and Unsplash.**

## Contributing

Contributions are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains the code structure and how to connect a real backend, and [ROADMAP.md](ROADMAP.md) lists what needs doing.

## License

Copyright (C) 2026 Coffee Finder contributors.

Licensed under the [GNU Affero General Public License](LICENSE), version 3 or (at your option) any later version. You may use, modify and redistribute it, including commercially. If you let people use a modified version over a network, you must offer them its source code. The software comes with no warranty. This is a summary; the license text is what applies.
