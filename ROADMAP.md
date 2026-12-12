# Roadmap

What is left to turn this demo into a production-ready product. **Every open item is free to take**: open an issue to say you are working on it.

The goal is an app that anyone can deploy for their own region and configure without changing code. Detailed design notes are in [PRODUCTION_PLAN.md](PRODUCTION_PLAN.md) (Vietnamese).

## Good first issues

- [ ] Keep Explore filters in the URL so results can be shared and the Back button works
- [ ] Show an error with a retry button when cafes fail to load (`CafeDataContext`, `ExplorePage`)
- [ ] Add an error boundary so one crash does not blank the whole page
- [ ] Load pages and the map on demand with `React.lazy`; everything is in one bundle of about 480 KB
- [ ] Add a favicon and a separate page title for each route
- [ ] Make the map tile URL configurable
- [ ] Add single-page-app fallback configuration for common hosts

## 1. Use it anywhere

- [ ] Move interface text into translation files, with English and Vietnamese included
- [ ] Replace the fixed city and amenity lists with data
- [ ] Support other time zones, currencies and distance units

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
