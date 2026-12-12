# Coffee Finder — Kế hoạch đưa thành sản phẩm sẵn sàng deploy

> Cập nhật: 04/12/2026

> **Trạng thái:** đây là bản thiết kế **đề xuất** cho ai muốn phát triển tiếp, không phải cam kết hay lịch phát hành. Danh sách việc đang chờ người làm nằm ở [ROADMAP.md](../../ROADMAP.md).

**Mục tiêu:** Coffee Finder là một **sản phẩm dùng chung**. Bất kỳ ai, ở bất kỳ quốc gia nào, với bất kỳ ngôn ngữ nào cũng có thể tự deploy một bản của riêng mình, rồi cấu hình tên, thương hiệu, thành phố, ngôn ngữ, tiền tệ và nhà cung cấp dịch vụ **mà không phải sửa code**.

**Mô hình phân phối (đã chốt):** mỗi người deploy chạy **một instance riêng** (single-tenant, tự host). Đây không phải một SaaS nhiều khách hàng dùng chung một hệ thống.

**Các quyết định đã chốt:**
- Supabase làm backend. Supabase là mã nguồn mở, nên có thể dùng bản cloud hoặc tự host.
- V1 gồm: Admin CMS có đăng nhập, tài khoản người dùng, đánh giá từ người dùng, đề xuất quán mới.
- Dữ liệu quán do admin của từng instance tự nhập.
- Phạm vi: **chỉ quán cà phê** (không làm bảng `categories`).
- Ngôn ngữ đi kèm sẵn: **tiếng Anh (`en`, mặc định) và tiếng Việt (`vi`)**; cấu trúc vẫn cho phép thêm ngôn ngữ khác sau này.
- Giấy phép: **AGPL-3.0-or-later**.

---

## 1. Khoảng cách đến một sản phẩm dùng chung

### 1.1 Những chỗ đang gắn cứng theo Việt Nam / theo demo

> Cập nhật 12/12/2026: phần lớn bảng này đã được xử lý (ngôn ngữ, múi giờ, tiền tệ, đơn vị, thành phố mẫu, bố cục RTL). Phần còn lại nằm trong ROADMAP.

| Chỗ gắn cứng | Vị trí | Cần thay bằng |
|---|---|---|
| Toàn bộ chữ trên giao diện viết thẳng bằng tiếng Việt | Gần như mọi file trong `pages/`, `components/`, `context/` | Hệ thống i18n với file dịch; ngôn ngữ mặc định cấu hình được |
| `lang="vi"` | `index.html` | Đặt động theo ngôn ngữ đang dùng; hỗ trợ `dir="rtl"` |
| Kiểu `City` cố định 3 thành phố | `types/cafe.ts`, `LocationContext`, `CafeForm`, `ExplorePage`, `HomePage` | Bảng `regions` trong DB, admin tự thêm |
| Kiểu `Amenity` cố định, nhãn tiếng Việt | `types/cafe.ts` | Bảng `amenities`, nhãn đa ngôn ngữ |
| Múi giờ `Asia/Ho_Chi_Minh` | `utils/opening.ts` | Múi giờ IANA lưu theo từng khu vực (hoặc từng quán) |
| `toLocaleString('vi-VN')` | `CafeCard`, `CafeDetailsPage` | `Intl.NumberFormat` / `Intl.DateTimeFormat` theo ngôn ngữ đang dùng |
| Giá là chuỗi `"40.000–80.000đ"` | `mockCafes.ts`, `CafeForm` | `price_min` / `price_max` dạng số + mã tiền tệ ISO 4217, hoặc mức giá `$`–`$$$$` |
| Chỉ dùng km | `utils/distance.ts` | Chọn km hoặc dặm theo cấu hình / ngôn ngữ |
| Giờ hiển thị dạng 24h | Nhiều nơi | Định dạng theo ngôn ngữ (12h / 24h) |
| `normalizeText` chỉ xử lý riêng chữ `đ` | `utils/text.ts` | Tìm kiếm không dấu ở DB (`unaccent` + `pg_trgm`); client dùng `Intl.Collator` |
| Tọa độ mặc định Hà Nội / Đà Nẵng | `LocationContext`, `CoffeeMap` | Tâm bản đồ và vùng mặc định lấy từ cấu hình |
| Nhãn "Dữ liệu minh họa", "thành phố demo" | `DemoBadge`, `HomePage`, `ExplorePage` | Bỏ hẳn; dữ liệu mẫu chỉ có trong seed tùy chọn |
| Google Fonts (chỉ chọn sẵn subset Latin + Việt) | `index.html` | Tự host font, có font dự phòng cho chữ CJK, Ả Rập, Cyrillic… |
| Tile OSM công cộng | `CoffeeMap.tsx` | Nhà cung cấp tile cấu hình được |
| Chỉ đường chỉ mở OpenStreetMap | `CafeDetailsPage` | Chọn được Google / Apple / OSM, hoặc tự nhận theo thiết bị |

### 1.2 Thiếu sót chung (không liên quan bản địa hóa)

| Hạng mục | Hiện tại | Cần có |
|---|---|---|
| Dữ liệu | `localStorage`, 27 quán giả | Postgres + PostGIS dùng chung cho mọi người dùng của instance |
| Tìm kiếm | Tải hết rồi lọc ở client | Truy vấn ở server: bán kính, không dấu, phân trang |
| Admin | Chỉ có khi chạy dev, sửa `localStorage` | CMS thật, đăng nhập + phân quyền |
| Tài khoản / review / đề xuất quán | Chưa có | Có, kèm kiểm duyệt và chống spam |
| Xu hướng | Số tĩnh | Lượt xem và lượt lưu thật, tính lại định kỳ |
| Ảnh | URL Unsplash | Upload, nén, resize |
| Giờ mở cửa | Một khung giờ cho mọi ngày | Theo từng ngày trong tuần, nhiều khung giờ, ngày nghỉ lễ |
| Cài đặt lần đầu | Không có | Trình cài đặt (setup wizard): tạo admin đầu tiên, nhập thương hiệu, ngôn ngữ, khu vực |
| Đóng gói để deploy | Không có | Hướng dẫn và cấu hình cho nhiều nền tảng; Docker Compose cho người tự host |
| Độ bền và vận hành | Chưa có Error Boundary, git, CI, giám sát lỗi, backup | Có đầy đủ; giám sát lỗi là tùy chọn |
| SEO / chia sẻ | Một `<title>`, không có OG | Meta theo trang và theo ngôn ngữ, `hreflang`, sitemap, thẻ OG |
| Pháp lý | Không có | **Mẫu** chính sách quyền riêng tư / điều khoản để người deploy tự chỉnh; banner đồng ý cookie bật/tắt được |

### 1.3 Lỗi trong code cần sửa
- ~~Toast trùng id và `toggleFavorite` hiện toast 2 lần~~ → đã sửa 12/12/2026.
- Bộ lọc ở Explore không ghi vào URL, nên không chia sẻ được link và nút Back mất bộ lọc.
- `CafeDataContext` bỏ qua các hàm tìm kiếm của repository; lỗi tải dữ liệu bị nuốt mất.
- ~~`react-router-dom` 7.18.4 có 2 CVE mức high~~ → đã nâng lên 7.18.7.
- Bundle 479 KB trong một file, chưa tách code.

---

## 2. Nguyên tắc thiết kế cho sản phẩm dùng chung

1. **Không gắn cứng bất kỳ giá trị nào phụ thuộc nơi deploy.** Thương hiệu, ngôn ngữ, khu vực, tiền tệ, đơn vị, múi giờ và nhà cung cấp đều là cấu hình.
2. **Hai tầng cấu hình:**
   - *Lúc build / deploy* (biến môi trường): URL và key của Supabase, nhà cung cấp tile, Sentry, Turnstile, analytics. Đây là các giá trị bí mật hoặc gắn với hạ tầng.
   - *Lúc chạy* (bảng `site_settings`, sửa qua admin): tên, logo, màu, ngôn ngữ, khu vực, tiền tệ, đơn vị, các tính năng bật/tắt, nội dung trang chủ, trang pháp lý.
3. **Mọi tính năng ngoài lõi đều bật/tắt được:** review, đề xuất quán, tài khoản, xu hướng, banner cookie, analytics.
4. **Mọi dịch vụ bên ngoài đều có thể thay thế:** tile bản đồ, SMTP, captcha, analytics, giám sát lỗi. Thiếu cấu hình thì tính năng tương ứng tự ẩn hoặc dùng mặc định an toàn, **không làm hỏng ứng dụng**.
5. **Nội dung do người dùng tạo giữ nguyên ngôn ngữ gốc.** Chỉ giao diện và các nhãn danh mục được dịch.
6. **Không có secret trong frontend.** Bảo mật nằm ở RLS của database.
7. **Cài đặt được trong khoảng 15 phút** khi làm theo README.

---

## 3. Kiến trúc đích

```
Trình duyệt (React SPA, Vite)
  ├─ i18n (react-i18next + ICU), Intl.* để định dạng
  ├─ TanStack Query  ──►  Supabase (cloud hoặc tự host)
  │                         ├─ Postgres + PostGIS + RLS   (dữ liệu, RPC tìm kiếm, site_settings)
  │                         ├─ Auth (email + các OAuth provider bật qua cấu hình)
  │                         ├─ Storage (ảnh quán, logo)
  │                         └─ Edge Functions (captcha, sitemap, OG, setup)
  ├─ Tile: cấu hình được (MapTiler / Stadia / Carto / OSM tự host / Protomaps)
  └─ Tùy chọn: Sentry, Plausible / Umami
Hosting tĩnh bất kỳ: Cloudflare Pages · Netlify · Vercel · Nginx/Caddy (Docker)
```

---

## 4. Mô hình dữ liệu (Postgres)

| Bảng | Cột chính | Ghi chú |
|---|---|---|
| `site_settings` | `id = 1`, `site_name`, `logo_path`, `source_url`, `theme jsonb`, `default_locale`, `enabled_locales text[]`, `default_currency`, `distance_unit` (`km` / `mi`), `default_region_id`, `features jsonb`, `home jsonb`, `setup_completed_at` | Một dòng duy nhất; thay cho cấu hình website đang ở `localStorage` |
| `site_pages` | `slug` (`privacy`, `terms`, `about`…), `locale`, `title`, `body_md` | Trang pháp lý và giới thiệu, có sẵn mẫu |
| `profiles` | `id`, `display_name`, `avatar_url`, `role` (`user` / `moderator` / `admin`), `locale` | Lưu cả ngôn ngữ người dùng chọn |
| `regions` | `id`, `slug`, `country_code` (ISO 3166-1), `timezone` (IANA), `center geography`, `default_zoom`, `sort_order` | Thay cho union `City`; không giới hạn quốc gia |
| `region_translations` | `region_id`, `locale`, `name` | Tên khu vực theo từng ngôn ngữ |
| `amenities` / `amenity_translations` | `id`, `slug`, `icon` / `amenity_id`, `locale`, `label` | Bộ tiện ích có sẵn trong seed, admin thêm được |
| `cafes` | `id uuid`, `slug`, `name`, `description`, `region_id`, `address` (dạng tự do + `address_components jsonb`), `location geography(Point,4326)`, `timezone` (để trống thì lấy theo khu vực), `price_level` (1–4), `price_min`, `price_max`, `currency`, `phone` (E.164), `website`, `socials jsonb`, `status`, `rating_avg`, `rating_count`, `created_by`, timestamps | Tên và mô tả giữ ngôn ngữ gốc; có thể thêm `cafe_translations` sau |
| `cafe_hours` | `cafe_id`, `weekday`, `open_time`, `close_time` | Nhiều khung giờ / ngày; hỗ trợ ca qua nửa đêm |
| `cafe_special_hours` | `cafe_id`, `date`, `closed`, `open_time`, `close_time`, `note` | Ngày lễ, ngày nghỉ đột xuất |
| `cafe_amenities`, `cafe_images` | như kế hoạch trước | `cafe_images.alt` |
| `favorites` | `user_id`, `cafe_id` | |
| `reviews`, `review_reports` | như kế hoạch trước, thêm `reviews.locale` | Có thể lọc review theo ngôn ngữ |
| `cafe_submissions` | các trường như `cafes`, `status`, `reviewer_note` | |
| `cafe_daily_stats` | `cafe_id`, `day`, `views`, `saves` | Dữ liệu tính xu hướng |
| `audit_log` | `actor_id`, `action`, `entity`, `entity_id`, `diff`, `at` | |

**RPC / view:** `search_cafes(q, region, lat, lng, radius_m, min_rating, open_now, amenities[], price_levels[], sort, locale, limit, offset)`; `cafes_in_bbox(...)`; `is_open_now(cafe_id)` tính theo `timezone` của quán; `trending_cafes` (materialized view, làm mới bằng `pg_cron`); `record_view(cafe_id)`; `complete_setup(...)`.

**Tìm kiếm đa ngôn ngữ:** `unaccent` + `pg_trgm` chạy tốt với chữ Latin có dấu (tiếng Việt, Pháp, Đức…). Với tiếng Trung / Nhật / Hàn / Thái, trigram kém chính xác hơn. V1 chấp nhận `ILIKE` + trigram; ghi chú khả năng tích hợp Meilisearch / Typesense làm tùy chọn ở V2.

**RLS:** công khai chỉ đọc dữ liệu `published`; admin / moderator được ghi; người dùng chỉ thao tác `favorites` / `reviews` của chính mình; người dùng không tự đổi được `role`; `site_settings` chỉ admin được ghi. **Tài khoản đầu tiên hoàn tất setup sẽ trở thành admin**, sau đó endpoint setup tự khóa.

---

## 5. Quốc tế hóa (i18n) và bản địa hóa (l10n)

- **Thư viện:** `react-i18next` + cú pháp ICU (để xử lý số nhiều và giống). Mỗi ngôn ngữ là một file JSON (`locales/<lang>/*.json`), tải lười (lazy load).
- **Ngôn ngữ đi kèm sẵn:** `en` (mặc định, dùng khi thiếu bản dịch) và `vi` (chuyển từ giao diện hiện tại). Hướng dẫn thêm ngôn ngữ mới nằm trong `CONTRIBUTING.md`.
- **Chọn ngôn ngữ theo thứ tự:** lựa chọn của người dùng → `profiles.locale` → `navigator.languages` → `default_locale`. Chỉ trong phạm vi `enabled_locales`.
- **URL:** có thể dùng tiền tố ngôn ngữ (`/en/...`, `/vi/...`) cho SEO, kèm `hreflang`. Bật/tắt qua cấu hình.
- **Định dạng:** số, tiền, ngày, giờ, khoảng cách và danh sách đều dùng `Intl.*`. Không tự ghép chuỗi.
- **RTL:** đặt `dir` trên `<html>`; Tailwind chuyển sang thuộc tính logic (`ms-*`, `me-*`, `start-*`, `end-*`) thay cho `ml/mr/left/right`.
- **Font:** tự host và cho phép thay font qua cấu hình theme; luôn có font hệ thống dự phòng cho các chữ viết khác.
- **Kiểm tra:** script CI phát hiện key dịch bị thiếu hoặc không còn dùng; ESLint chặn chuỗi hiển thị viết thẳng trong JSX (`i18next/no-literal-string`).
- **Mẫu pháp lý** (privacy, terms) có sẵn bằng `en` / `vi`, ghi rõ là mẫu và **người deploy phải tự điều chỉnh theo luật nơi họ hoạt động** (GDPR, CCPA, luật dữ liệu cá nhân địa phương…).

---

## 6. Đóng gói và hướng dẫn deploy

| Cách deploy | Nội dung cung cấp |
|---|---|
| **Supabase Cloud + host tĩnh** (khuyến nghị cho đa số) | Nút deploy một chạm cho Netlify / Vercel / Cloudflare Pages; `supabase db push` để áp migration; script `npm run setup` hỏi biến môi trường rồi ghi `.env` |
| **Tự host hoàn toàn** | `docker-compose.yml` gồm frontend (Caddy/Nginx, tự cấp HTTPS) + Supabase self-hosted; tài liệu backup / restore |
| **Build tĩnh thủ công** | `npm run build`, kèm file cấu hình mẫu cho Nginx, Apache, Caddy, S3 + CloudFront |

**Cấu hình lúc chạy cho bản build tĩnh:** để một bản build dùng được cho nhiều môi trường, frontend đọc `/config.json` (sinh lúc deploy hoặc lúc container khởi động) thay vì chỉ dựa vào `VITE_*` lúc build.

**Đi kèm:**
- `.env.example` có chú thích đầy đủ.
- File SPA fallback và header bảo mật cho từng nền tảng (`_redirects`, `_headers`, `vercel.json`, `netlify.toml`, `nginx.conf`).
- `seed/demo.sql` tùy chọn để chạy thử (tách khỏi production).
- `README` gồm yêu cầu hệ thống, cài đặt nhanh, bảng biến môi trường, cách nâng cấp phiên bản (chạy migration), backup, xử lý sự cố thường gặp.
- `CHANGELOG.md`, gắn phiên bản theo semver, tag release trên GitHub.
- `LICENSE`: **AGPL-3.0-or-later** (đã thêm). Mỗi file mã nguồn có header `SPDX-License-Identifier: AGPL-3.0-or-later`.
- **Link "Mã nguồn" ở footer** (bắt buộc theo Điều 13 của AGPL với ứng dụng web): cấu hình qua `site_settings.source_url`, mặc định trỏ về repo gốc. Tài liệu nhắc người deploy: nếu đã sửa code thì phải trỏ link này về mã nguồn bản đã sửa của họ.
- Kiểm tra giấy phép của dependency trong CI (ví dụ `license-checker`) để chặn thư viện không tương thích với AGPL. Hiện tại React, Leaflet, lucide-react, React Router đều dùng MIT / BSD / ISC, tương thích với AGPL.

**Setup wizard** (lần đầu truy cập khi `setup_completed_at` còn trống): tạo tài khoản admin → tên và logo → ngôn ngữ mặc định và các ngôn ngữ bật → tiền tệ và đơn vị → khu vực đầu tiên (chọn trên bản đồ, tự lấy múi giờ) → bật/tắt tính năng → xong.

---

## 7. Lộ trình theo giai đoạn

Ước lượng cho 1 lập trình viên toàn thời gian: **khoảng 9–12 tuần**.

### Giai đoạn 0 — Nền móng (2–3 ngày)
- [x] `git init`, GitHub, CI (lint, typecheck, test, build), `.nvmrc` + `engines`.
- [x] Nâng `react-router-dom` lên ≥ 7.18.7; sửa lỗi toast và `toggleFavorite`.
- [ ] Error Boundary; trạng thái lỗi thật khi tải dữ liệu.
- [ ] Tách bundle bằng `React.lazy`.
- [ ] Nạp cấu hình lúc chạy (`/config.json`); tile bản đồ cấu hình được.
- [ ] File SPA fallback và header bảo mật cho từng nền tảng; favicon, manifest; tự host font.

### Giai đoạn 1 — i18n và bỏ phần gắn cứng (5–7 ngày)
- [ ] Cài `react-i18next`; tách toàn bộ chữ trên giao diện vào `locales/en` và `locales/vi`.
- [ ] Bật rule ESLint chặn chuỗi viết thẳng; script kiểm tra key dịch trong CI.
- [ ] Mọi định dạng số, tiền, ngày, giờ, khoảng cách chuyển sang `Intl.*`; hỗ trợ km / dặm.
- [ ] Chuyển Tailwind sang thuộc tính logic để hỗ trợ RTL; thử với một ngôn ngữ RTL giả lập.
- [ ] `isCafeOpen` nhận múi giờ làm tham số; bỏ `Asia/Ho_Chi_Minh`.
- [ ] Bỏ `City` / `Amenity` cố định, `DemoBadge` và tọa độ mặc định viết cứng.

### Giai đoạn 2 — Backend Supabase (7–9 ngày)
- [ ] Migration cho schema ở mục 4 (kèm bảng dịch và `site_settings`); bật `postgis`, `unaccent`, `pg_trgm`, `pg_cron`.
- [ ] RLS, policy cho Storage, các RPC, trigger tính điểm và ghi audit.
- [ ] Seed mặc định (bộ tiện ích + bản dịch `en` / `vi`, mẫu trang pháp lý) và seed demo tùy chọn.
- [ ] Test RLS và test RPC (pgTAP) trong CI.

### Giai đoạn 3 — Frontend dùng dữ liệu thật (6–7 ngày)
- [ ] TanStack Query + `SupabaseCafeRepository`; bỏ `MockCafeRepository` khỏi bản build production.
- [ ] Bộ lọc đồng bộ URL, phân trang, gom cụm marker, lọc theo tiện ích và mức giá.
- [ ] URL quán dạng slug; giờ mở cửa theo tuần và ngày đặc biệt; chỉ đường theo nhà cung cấp cấu hình.
- [ ] Theme, thương hiệu và nội dung trang chủ đọc từ `site_settings`.

### Giai đoạn 4 — Setup wizard và tài khoản (5–6 ngày)
- [ ] Setup wizard (mục 6); khóa sau khi hoàn tất.
- [ ] Auth: email (magic link / mật khẩu); OAuth (Google, GitHub, Apple, Facebook…) **bật theo cấu hình**, nút đăng nhập tự hiện theo provider đã bật.
- [ ] Trang tài khoản: ngôn ngữ, xuất dữ liệu cá nhân, xóa tài khoản.
- [ ] Favorites đồng bộ khi đăng nhập; gộp danh sách đã lưu ở `localStorage`.

### Giai đoạn 5 — Admin CMS (7–8 ngày)
- [ ] `/admin` được bảo vệ bằng role + RLS; tách bundle riêng.
- [ ] CRUD quán: nháp / xuất bản, chọn vị trí trên bản đồ, giờ theo tuần, ngày đặc biệt, upload nhiều ảnh (nén ở client).
- [ ] Quản lý khu vực, tiện ích và bản dịch của chúng.
- [ ] Cài đặt site: thương hiệu, theme, ngôn ngữ, tiền tệ, đơn vị, bật/tắt tính năng, trang pháp lý.
- [ ] Quản lý người dùng và role; xem audit log; dashboard số liệu thật.
- [ ] Nhập / xuất dữ liệu quán dạng CSV / JSON để người deploy nhập hàng loạt.

### Giai đoạn 6 — Review và đề xuất quán (6–7 ngày)
- [ ] Review, báo cáo vi phạm, hàng chờ kiểm duyệt; chế độ đăng ngay hoặc chờ duyệt là một tùy chọn cấu hình.
- [ ] Đề xuất quán và luồng duyệt.
- [ ] Chống spam: captcha cấu hình được (Turnstile / hCaptcha, tắt được), giới hạn tần suất trong DB, độ tuổi tài khoản tối thiểu cấu hình được.

### Giai đoạn 7 — Hoàn thiện, đóng gói, phát hành (7–10 ngày)
- [ ] SEO: meta theo trang và theo ngôn ngữ, `hreflang`, `sitemap.xml`, thẻ OG cho trang quán (qua Edge Function).
- [ ] Banner đồng ý cookie (chỉ hiện khi bật analytics hoặc dịch vụ cần đồng ý).
- [ ] Accessibility: đạt WCAG 2.1 AA; kiểm tra bằng axe trong E2E.
- [ ] Hiệu năng: Lighthouse ≥ 90 trên mobile; ngân sách dung lượng bundle trong CI.
- [ ] E2E (Playwright): setup wizard, tìm kiếm, favorites, review, admin CRUD, duyệt đề xuất, đổi ngôn ngữ, giao diện RTL.
- [ ] Đóng gói: Docker Compose, nút deploy một chạm, cấu hình mẫu cho từng nền tảng.
- [ ] Tài liệu: README, hướng dẫn deploy cho từng nền tảng, nâng cấp, backup / restore, thêm ngôn ngữ, mô tả kiến trúc.
- [ ] Thử deploy từ đầu theo đúng tài liệu trên ít nhất 2 nền tảng (một cloud, một Docker); sửa mọi bước gây vướng.
- [ ] Phát hành `v1.0.0`: tag, CHANGELOG, release notes.

---

## 8. Rủi ro và lưu ý

| Rủi ro | Cách giảm thiểu |
|---|---|
| Người deploy cấu hình sai RLS / secret | RLS nằm sẵn trong migration, không yêu cầu cấu hình tay; `npm run doctor` kiểm tra cấu hình và cảnh báo |
| Hạn mức của dịch vụ miễn phí (tile, SMTP, Supabase Free có thể tạm dừng project) | Ghi rõ trong tài liệu; khuyến nghị cấu hình cho production |
| Nghĩa vụ pháp lý khác nhau theo quốc gia | Chỉ cung cấp **mẫu**; tài liệu nhấn mạnh người deploy tự chịu trách nhiệm tuân thủ luật địa phương |
| Spam / nội dung xấu | Kiểm duyệt, captcha, giới hạn tần suất, quy trình gỡ bài |
| Nâng cấp phiên bản làm hỏng dữ liệu | Migration theo thứ tự, không phá dữ liệu; hướng dẫn backup trước khi nâng cấp; test migration trong CI |
| Tìm kiếm kém với chữ CJK / Thái | Ghi rõ giới hạn; để khả năng tích hợp Meilisearch / Typesense mở cho V2 |
| Phụ thuộc Supabase | Supabase mã nguồn mở và tự host được; dữ liệu là Postgres chuẩn |

---

## 9. Câu hỏi còn mở (cần bạn quyết)

1. ~~Mô hình phân phối~~ → **Đã chốt:** instance riêng, mỗi người tự deploy.
2. ~~Giấy phép~~ → **Đã chốt:** AGPL-3.0-or-later; file `LICENSE` đã được thêm.
3. ~~Phạm vi~~ → **Đã chốt:** chỉ quán cà phê.
4. ~~Ngôn ngữ đi kèm~~ → **Đã chốt:** `en` + `vi`.
