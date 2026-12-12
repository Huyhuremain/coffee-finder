# Coffee Finder V1.0 — Implementation Plan

> Tài liệu lịch sử: kế hoạch ban đầu của bản demo, có thể không còn khớp với code. Xem [CONTRIBUTING.md](../../CONTRIBUTING.md) và [ROADMAP.md](../../ROADMAP.md).

## Mục tiêu

Xây dựng website React responsive giúp người dùng khám phá quán cà phê minh họa tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng; hỗ trợ tìm kiếm, lọc, định vị, bản đồ, chi tiết quán và danh sách yêu thích lưu trên trình duyệt.

## Phạm vi

- Bốn trang: Home, Explore, Cafe Details, Favorites.
- 27 quán hư cấu với dữ liệu cố định và nhãn “Dữ liệu minh họa”.
- GPS dùng Browser Geolocation API; không gửi tọa độ tới dịch vụ ngoài.
- Bản đồ dùng OpenStreetMap/React Leaflet; danh sách vẫn hoạt động nếu tile không tải được.
- Không có backend, đăng nhập, database hoặc API địa điểm thật.

## Công nghệ

- React 19, TypeScript, Vite.
- React Router, Lucide React.
- Tailwind CSS cho design system và responsive UI.
- Leaflet + React Leaflet cho bản đồ.
- Vitest + React Testing Library cho kiểm thử.
- LocalStorage cho favorites.

## Kiến trúc

- `src/components`: UI dùng chung, layout, card, bản đồ và trạng thái.
- `src/pages`: bốn trang và trang 404.
- `src/data`: mock data cố định, không được import trực tiếp từ component.
- `src/services`: repository contract và mock implementation.
- `src/context`: vị trí, favorites và toast toàn ứng dụng.
- `src/hooks`: hooks truy cập context và geolocation.
- `src/utils`: khoảng cách, tìm kiếm, ranking và filter/sort.
- `src/types`: model và filter types.

UI chỉ gọi `CafeRepository`; sau này có thể thay `MockCafeRepository` bằng `ApiCafeRepository` mà không đổi component.

## Chức năng và trình tự

1. Thiết lập Vite/TypeScript/Tailwind/test/lint.
2. Tạo types, 27 mock cafes, thuật toán Haversine, normalize tiếng Việt, weighted rating và trending score.
3. Tạo repository/service và context cho vị trí, favorites, toast.
4. Tạo layout, navigation, card, map, loading/empty/error states.
5. Hoàn thiện Home, Explore, Details, Favorites.
6. Tích hợp GPS, tổ hợp bộ lọc, chế độ list/map, chỉ đường demo.
7. Hoàn thiện responsive, accessibility, fallback ảnh, reduced motion.
8. Viết test, chạy typecheck/lint/test/build và sửa lỗi.
9. Hoàn thiện README.

## Kiểm thử

- Unit: Haversine, tìm kiếm không dấu, tổ hợp filter, weighted rating, trending.
- Integration: favorites/localStorage, GPS lỗi, empty results, invalid details ID.
- Static: TypeScript và ESLint.
- Packaging: production build.
- Browser smoke test nếu môi trường local preview hỗ trợ.

## Tiêu chí hoàn thành

- Bốn trang hoạt động và có đường dẫn rõ ràng.
- Dữ liệu qua repository, không hardcode trong component.
- Search/filter/sort/GPS/map/favorites/details hoạt động.
- Responsive từ 360px tới desktop, có loading/empty/error/focus state.
- Tất cả kiểm tra bắt buộc chạy thành công hoặc được báo cáo chính xác.

