# Design proposal

How Coffee Finder could grow from this demo into a production-ready product. This is a proposal for whoever continues the project, not a commitment. Open tasks are in the [roadmap](../ROADMAP.md).

A longer version, with more detail on phases and deployment, is available in [Vietnamese](vi/PRODUCTION_PLAN.md).

## Goal

Anyone, in any country and language, can deploy their own instance and configure its name, cities, languages, currency and services **without changing code**. Each instance is independent; this is not a shared multi-tenant service. The scope is coffee shops only.

## Principles

1. **Nothing depends on where it is deployed.** Brand, languages, cities, currencies, units, time zones and service providers are all settings.
2. **Two levels of settings.** Infrastructure values and keys come from the environment. Brand, languages, cities and features are edited in the admin area.
3. **External services are replaceable.** If map tiles, email, captcha or analytics are not configured, the feature is hidden and the app keeps working.
4. **User content stays in its original language.** Only the interface and category names are translated.
5. **Permissions are enforced on the server**, never only by hiding buttons.

## Suggested architecture

- **Frontend:** this React app, with data fetched through a library such as TanStack Query.
- **Backend:** Supabase, which is open source and can be self-hosted. It provides PostgreSQL, sign-in, file storage and row-level security.
- **Search:** PostGIS for distance, plus `unaccent` and `pg_trgm` for tolerant text search. Chinese, Japanese, Korean and Thai may later need a dedicated search engine.
- **Hosting:** any static host, or Docker for people who host everything themselves.

## Data model

| Table | Purpose |
|---|---|
| `site_settings` | One row: name, logo, theme, default and enabled languages, feature switches, source code URL |
| `cities`, `city_translations` | Country, coordinates, IANA time zone, ISO 4217 currency, localized names |
| `cafes` | Name, slug, description, city, address, coordinates, price range, contact details, draft or published status |
| `cafe_hours`, `cafe_special_hours` | Opening hours per weekday, with several periods per day, and exceptions such as holidays |
| `amenities`, `amenity_translations`, `cafe_amenities` | Amenities that administrators can extend |
| `cafe_images` | Uploaded photos with alternative text |
| `profiles` | Display name, role (`user`, `moderator`, `admin`) and language |
| `favorites` | Cafes saved by each user |
| `reviews`, `review_reports` | One review per user and cafe, plus reports for moderators |
| `cafe_submissions` | Suggested cafes waiting for approval |
| `cafe_daily_stats` | Daily views and saves, used for real trends |
| `audit_log` | Changes made by administrators |

## Access rules

- Everyone can read published cafes and reviews.
- Users can only change their own favorites, reviews and profile, and cannot change their own role.
- Moderators and administrators manage cafes and content. Only administrators change site settings and roles.
- On first run, a setup page creates the first administrator and then locks itself.

## Before a public launch

- Automated tests for the access rules, and end-to-end tests for the main flows
- Backups, including a tested restore
- Rate limits and spam protection on reviews and submissions
- Account deletion and export of personal data
- Privacy policy and terms templates, which each deployer adapts to local law
- A visible "Source code" link, needed under AGPL section 13 when a modified version is hosted
