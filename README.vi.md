# Coffee Finder

[English](README.md) · **Tiếng Việt**

Ứng dụng web mã nguồn mở giúp tìm quán cà phê: tìm kiếm, lọc, xem trên bản đồ và lưu quán yêu thích.

> **Trạng thái: bản demo giao diện đã chạy được.** Dự án chưa có backend. 27 quán đều là hư cấu và thay đổi chỉ lưu trong trình duyệt của bạn. Ai cũng có thể fork và phát triển tiếp; xem [roadmap](ROADMAP.md).

![Trang chủ](docs/images/home.png)

<details>
<summary>Thêm ảnh chụp màn hình</summary>

![Trang khám phá và bộ lọc](docs/images/explore.png)
![Chi tiết quán và bản đồ](docs/images/cafe.png)
![Trang quản trị](docs/images/admin.png)

</details>

## Tính năng

- Mặc định là tiếng Anh, có sẵn tiếng Việt và dễ thêm ngôn ngữ khác
- Giờ mở cửa theo múi giờ của từng thành phố, giá theo tiền tệ địa phương, khoảng cách theo kilômét hoặc dặm
- Tìm theo tên, quận, thành phố hoặc địa chỉ, có dấu hay không dấu đều được
- Lọc theo thành phố, bán kính, đánh giá và quán đang mở; sắp xếp theo khoảng cách, đánh giá hoặc độ phổ biến
- Xem dạng danh sách hoặc bản đồ (Leaflet + OpenStreetMap)
- Tính khoảng cách từ vị trí của bạn ngay trong trình duyệt; tọa độ không gửi tới máy chủ của ứng dụng
- Trang chi tiết với giờ mở cửa, giá, tiện ích và bản đồ
- Lưu quán yêu thích trong trình duyệt
- Dùng được với bàn phím, trình đọc màn hình, điện thoại và ngôn ngữ viết từ phải sang trái
- Trang quản trị demo để sửa quán và nội dung website (chỉ có ở chế độ phát triển)

## Chạy dự án

Cần Node.js 22.22.2+, 24.15+ hoặc 26+.

```bash
git clone https://github.com/Huyhuremain/coffee-finder.git
cd coffee-finder
npm ci
npm run dev
```

Mở <http://localhost:5173>. Trang quản trị ở <http://localhost:5173/admin>. Không cần API key hay biến môi trường nào.

| Lệnh | Tác dụng |
|---|---|
| `npm run dev` | Chạy máy chủ phát triển |
| `npm run lint` | Kiểm tra code bằng ESLint |
| `npm test` | Chạy test |
| `npm run build` | Kiểm tra kiểu và build vào `dist/` |
| `npm run preview` | Chạy thử bản build production trên máy |

## Công nghệ

React 19, TypeScript, Vite, Tailwind CSS 3, React Router 7, i18next, Leaflet, Vitest và Testing Library.

## Trước khi deploy

Bản demo này chưa sẵn sàng cho production. Nếu bạn vẫn muốn đưa lên host, cần biết:

- **Bản build production không có trang quản trị.** Trang này không có đăng nhập và chỉ sửa dữ liệu trong trình duyệt hiện tại.
- **Host phải trả về `index.html` cho các đường dẫn không khớp file nào**, nếu không thì mở thẳng `/explore` sẽ ra lỗi 404.
- **Tile bản đồ lấy từ máy chủ công cộng của OpenStreetMap.** Hãy đọc [chính sách sử dụng](https://operations.osmfoundation.org/policies/tiles/) và đổi sang nhà cung cấp khác nếu dùng nhiều.
- **Font và ảnh mẫu tải từ Google Fonts và Unsplash.**

## Đóng góp

Mọi đóng góp đều được hoan nghênh. [CONTRIBUTING.md](CONTRIBUTING.md) (tiếng Anh) giải thích cấu trúc code và cách nối backend thật; [ROADMAP.md](ROADMAP.md) liệt kê những việc cần làm. Bạn có thể viết issue và pull request bằng tiếng Việt hoặc tiếng Anh.

## Giấy phép

Copyright (C) 2026 Coffee Finder contributors.

Phát hành theo [GNU Affero General Public License](LICENSE) phiên bản 3 hoặc (tùy bạn chọn) bất kỳ phiên bản nào mới hơn. Bạn được dùng, sửa và phân phối lại, kể cả cho mục đích thương mại. Nếu bạn cho người khác dùng bản đã sửa qua mạng, bạn phải cung cấp mã nguồn của bản đó cho họ. Phần mềm không kèm bảo hành. Đây chỉ là tóm tắt; văn bản giấy phép mới có hiệu lực.
