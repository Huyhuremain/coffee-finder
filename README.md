# Coffee Finder V1.0

Coffee Finder là website demo responsive giúp tìm và khám phá 27 quán cà phê **hư cấu** tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng. Toàn bộ địa điểm, đánh giá, giờ mở cửa và xu hướng đều là dữ liệu minh họa.

## Tính năng

- Home với quán gần vị trí tham chiếu, xếp hạng có trọng số và xu hướng 7/30 ngày.
- Explore với tìm kiếm tiếng Việt không dấu, bộ lọc phối hợp, sắp xếp và chế độ danh sách/bản đồ.
- Browser Geolocation, tính khoảng cách Haversine hoàn toàn trong trình duyệt.
- Bản đồ OpenStreetMap với marker quán và vị trí tham chiếu.
- Trang chi tiết với tiện ích, giờ mở cửa, giá, bản đồ và liên kết tọa độ demo.
- Favorites lưu trong LocalStorage, đồng bộ trên mọi trang và an toàn trước dữ liệu hỏng.
- Responsive, keyboard focus, loading/empty/error states và reduced motion.

## Chạy dự án

Yêu cầu Node.js 20 trở lên.

```bash
npm install
npm run dev
```

Vite mặc định mở tại `http://localhost:5173` (hoặc cổng kế tiếp nếu cổng này đang bận).

## Kiểm tra

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

## Kiến trúc dữ liệu

UI phụ thuộc vào interface `CafeRepository` tại `src/services/CafeRepository.ts`, không import mock data trực tiếp. Bản V1 dùng `MockCafeRepository`. Để nối API thật, tạo `ApiCafeRepository` triển khai cùng interface rồi thay instance được export tại `src/services/MockCafeRepository.ts` (hoặc chuyển sang dependency injection) mà không cần sửa các component.

Mock data cố định nằm trong `src/data/mockCafes.ts`. Các thuật toán tìm kiếm, khoảng cách, bộ lọc và ranking nằm riêng trong `src/utils` để có thể kiểm thử độc lập.

## Giới hạn V1.0

- Không có backend, tài khoản, database hoặc dữ liệu địa điểm thật.
- Nền bản đồ cần Internet để tải tile OpenStreetMap; danh sách quán vẫn dùng được nếu tile thất bại.
- GPS chỉ dùng làm vị trí tham chiếu trong trình duyệt và không được gửi tới server của ứng dụng.
- Liên kết bản đồ ngoài chỉ mở tọa độ quán mô phỏng.
- Ảnh demo tải từ Unsplash và có fallback khi ảnh lỗi.

## Giấy phép

Copyright (C) 2026 Coffee Finder contributors.

Coffee Finder là phần mềm tự do, phát hành theo [GNU Affero General Public License phiên bản 3](LICENSE) hoặc (tùy bạn chọn) bất kỳ phiên bản nào mới hơn (`AGPL-3.0-or-later`).

Tóm tắt (không thay thế văn bản giấy phép):

- Bạn được dùng, sửa, deploy và phân phối lại miễn phí, kể cả cho mục đích thương mại.
- Nếu bạn **sửa mã nguồn** và cho người khác dùng bản đã sửa qua mạng (ví dụ deploy thành website), bạn phải **cung cấp mã nguồn bản đã sửa** cho người dùng đó theo cùng giấy phép (Điều 13).
- Phần mềm được cung cấp **không kèm bất kỳ bảo hành nào**.
