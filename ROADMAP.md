# Roadmap

What is left to turn this demo into a production-ready product. **Every open item is free to take**: open an issue to say you are working on it.

The goal is an app that anyone can deploy for their own region and configure without changing code. Design notes are in [docs/DESIGN.md](docs/DESIGN.md).

## Good first issues

- [ ] Translate the interface into another language ([how to](CONTRIBUTING.md#adding-a-language))
- [ ] Keep Explore filters in the URL so results can be shared and the Back button works
- [ ] Show an error with a retry button when cafes fail to load (`CafeDataContext`, `ExplorePage`)
- [ ] Add an error boundary so one crash does not blank the whole page
- [ ] Load pages and the map on demand with `React.lazy`; everything is in one bundle of about 560 KB
- [ ] Add a favicon and a separate page title for each route
- [ ] Make the map tile URL configurable
- [ ] Add single-page-app fallback configuration for common hosts

## 1. Use it anywhere

- [x] Interface text in translation files, with English and Vietnamese included
- [x] Time zones, currencies and distance units
- [ ] Manage cities and amenities in the admin area instead of in code
- [ ] Load only the active language instead of all of them

## 2. Real data

- [ ] Backend and database with search by distance and pagination
- [ ] Connect the frontend to it ([what this involves](CONTRIBUTING.md#connecting-a-real-backend))
- [ ] Opening hours for each day of the week
- [ ] Marker clustering on the map

## 3. Accounts and administration

- [ ] Sign-in, and favorites synced between devices
- [ ] Admin area with login, permissions and image upload
- [ ] First-run setup

## 4. Community

- [ ] User reviews with moderation and spam protection
- [ ] Suggestions for new cafes

## 5. Release

- [ ] "Source code" link in the footer, needed to meet AGPL section 13 when a modified version is hosted
- [ ] Search engine and link-sharing metadata
- [ ] End-to-end tests
- [ ] Docker setup and deployment guides
- [ ] Privacy policy and terms templates

## Done

- [x] Frontend demo: search, filters, map, cafe details, favorites, demo admin area
- [x] Continuous integration: lint, tests and build
- [x] AGPL-3.0-or-later license
