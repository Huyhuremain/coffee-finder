import type { Amenity, Cafe, City } from '../types/cafe'

interface CafeSeed {
  id: string
  name: string
  city: City
  district: string
  address: string
  latitude: number
  longitude: number
  rating: number
  reviews: number
  popularity: number
  open: string
  close: string
  price: string
  amenities: Amenity[]
  image: number
}

const images = [
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=82',
]

const seeds: CafeSeed[] = [
  { id: 'hn-amber', name: 'Amber & Oak', city: 'Hà Nội', district: 'Hoàn Kiếm', address: '12 Ngõ Ánh Dương, Hoàn Kiếm', latitude: 21.0293, longitude: 105.8522, rating: 4.8, reviews: 824, popularity: 96, open: '07:00', close: '22:30', price: '45.000–85.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh', 'Yên tĩnh'], image: 0 },
  { id: 'hn-may', name: 'Mây Tháng Mười', city: 'Hà Nội', district: 'Ba Đình', address: '28 Phố Gió, Ba Đình', latitude: 21.0382, longitude: 105.8214, rating: 4.7, reviews: 426, popularity: 89, open: '07:30', close: '23:00', price: '40.000–75.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Pet friendly'], image: 1 },
  { id: 'hn-hien', name: 'Hiên Nâu', city: 'Hà Nội', district: 'Đống Đa', address: '9 Ngõ Thơ, Đống Đa', latitude: 21.0184, longitude: 105.8294, rating: 4.6, reviews: 1203, popularity: 93, open: '06:30', close: '22:00', price: '35.000–70.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Chỗ đỗ xe'], image: 2 },
  { id: 'hn-nomad', name: 'Nomad Brew Lab', city: 'Hà Nội', district: 'Tây Hồ', address: '41 Đường Ven Hồ, Tây Hồ', latitude: 21.0643, longitude: 105.8261, rating: 4.9, reviews: 188, popularity: 91, open: '08:00', close: '22:00', price: '55.000–110.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Ngoài trời', 'Pet friendly'], image: 3 },
  { id: 'hn-tram', name: 'Trạm Rang', city: 'Hà Nội', district: 'Cầu Giấy', address: '17 Ngõ Mộc, Cầu Giấy', latitude: 21.0366, longitude: 105.7903, rating: 4.5, reviews: 697, popularity: 82, open: '07:00', close: '21:30', price: '35.000–68.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh'], image: 4 },
  { id: 'hn-lam', name: 'Lam Coffee Room', city: 'Hà Nội', district: 'Hai Bà Trưng', address: '63 Phố Bình Minh, Hai Bà Trưng', latitude: 21.0087, longitude: 105.8491, rating: 4.4, reviews: 312, popularity: 74, open: '07:00', close: '22:30', price: '38.000–72.000đ', amenities: ['Wi-Fi', 'Máy lạnh', 'Yên tĩnh'], image: 5 },
  { id: 'hn-lune', name: 'Lune Corner', city: 'Hà Nội', district: 'Thanh Xuân', address: '21 Ngõ Trăng, Thanh Xuân', latitude: 20.9991, longitude: 105.8128, rating: 4.3, reviews: 84, popularity: 65, open: '08:00', close: '23:00', price: '32.000–65.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh'], image: 6 },
  { id: 'hn-roots', name: 'Roots & Rituals', city: 'Hà Nội', district: 'Long Biên', address: '5 Phố Cỏ May, Long Biên', latitude: 21.041, longitude: 105.8743, rating: 4.7, reviews: 245, popularity: 86, open: '06:30', close: '21:00', price: '42.000–80.000đ', amenities: ['Wi-Fi', 'Chỗ đỗ xe', 'Ngoài trời'], image: 7 },
  { id: 'hn-gac', name: 'Gác Nắng', city: 'Hà Nội', district: 'Hoàn Kiếm', address: '38 Ngõ Hoa, Hoàn Kiếm', latitude: 21.0321, longitude: 105.847, rating: 4.6, reviews: 952, popularity: 94, open: '07:00', close: '23:30', price: '40.000–78.000đ', amenities: ['Wi-Fi', 'Máy lạnh', 'Ngoài trời'], image: 8 },
  { id: 'hcm-copper', name: 'Copper Bean Society', city: 'TP. Hồ Chí Minh', district: 'Quận 1', address: '16 Đường Ban Mai, Quận 1', latitude: 10.7764, longitude: 106.7011, rating: 4.8, reviews: 1642, popularity: 99, open: '07:00', close: '23:00', price: '55.000–105.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh'], image: 3 },
  { id: 'hcm-slow', name: 'Slow Sunday', city: 'TP. Hồ Chí Minh', district: 'Quận 3', address: '44 Đường Dịu Dàng, Quận 3', latitude: 10.7849, longitude: 106.6874, rating: 4.7, reviews: 885, popularity: 95, open: '07:30', close: '22:30', price: '48.000–92.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Pet friendly'], image: 4 },
  { id: 'hcm-atelier', name: 'Atelier Cà Phê', city: 'TP. Hồ Chí Minh', district: 'Bình Thạnh', address: '8 Hẻm Màu Nắng, Bình Thạnh', latitude: 10.8021, longitude: 106.7112, rating: 4.9, reviews: 376, popularity: 97, open: '08:00', close: '22:00', price: '58.000–115.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh', 'Yên tĩnh'], image: 5 },
  { id: 'hcm-sai-gon', name: 'Sài Gòn Thảnh Thơi', city: 'TP. Hồ Chí Minh', district: 'Phú Nhuận', address: '27 Hẻm Lá, Phú Nhuận', latitude: 10.7983, longitude: 106.6791, rating: 4.5, reviews: 1130, popularity: 88, open: '06:00', close: '22:00', price: '32.000–68.000đ', amenities: ['Wi-Fi', 'Chỗ đỗ xe', 'Ngoài trời'], image: 6 },
  { id: 'hcm-canopy', name: 'Canopy Coffee', city: 'TP. Hồ Chí Minh', district: 'Thảo Điền', address: '52 Đường Vòm Xanh, Thảo Điền', latitude: 10.8062, longitude: 106.731, rating: 4.6, reviews: 541, popularity: 90, open: '07:00', close: '22:30', price: '50.000–98.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Pet friendly', 'Chỗ đỗ xe'], image: 7 },
  { id: 'hcm-serein', name: 'Serein Workspace', city: 'TP. Hồ Chí Minh', district: 'Quận 7', address: '19 Đường Tĩnh Lặng, Quận 7', latitude: 10.7294, longitude: 106.7168, rating: 4.4, reviews: 268, popularity: 76, open: '07:00', close: '21:30', price: '45.000–90.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh', 'Yên tĩnh', 'Chỗ đỗ xe'], image: 8 },
  { id: 'hcm-moc', name: 'Mộc Nhiên Brew', city: 'TP. Hồ Chí Minh', district: 'Gò Vấp', address: '33 Hẻm Đất, Gò Vấp', latitude: 10.8389, longitude: 106.6714, rating: 4.3, reviews: 654, popularity: 72, open: '06:30', close: '22:00', price: '30.000–62.000đ', amenities: ['Wi-Fi', 'Chỗ đỗ xe', 'Ngoài trời'], image: 0 },
  { id: 'hcm-tide', name: 'Tide & Toast', city: 'TP. Hồ Chí Minh', district: 'Quận 4', address: '11 Đường Bến Mơ, Quận 4', latitude: 10.7598, longitude: 106.7032, rating: 4.6, reviews: 147, popularity: 80, open: '08:00', close: '23:00', price: '42.000–88.000đ', amenities: ['Wi-Fi', 'Máy lạnh'], image: 1 },
  { id: 'hcm-studio', name: 'Studio Ở Đây', city: 'TP. Hồ Chí Minh', district: 'Quận 10', address: '70 Đường Chạm, Quận 10', latitude: 10.7727, longitude: 106.668, rating: 4.7, reviews: 472, popularity: 87, open: '07:30', close: '22:30', price: '45.000–82.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh'], image: 2 },
  { id: 'dn-salt', name: 'Salt & Sand Coffee', city: 'Đà Nẵng', district: 'Sơn Trà', address: '24 Đường Gió Biển, Sơn Trà', latitude: 16.0687, longitude: 108.2392, rating: 4.8, reviews: 965, popularity: 98, open: '06:00', close: '22:30', price: '38.000–80.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Pet friendly', 'Chỗ đỗ xe'], image: 6 },
  { id: 'dn-harbor', name: 'Harbor Roastery', city: 'Đà Nẵng', district: 'Hải Châu', address: '7 Đường Bến Sáng, Hải Châu', latitude: 16.0666, longitude: 108.2208, rating: 4.7, reviews: 731, popularity: 92, open: '06:30', close: '22:00', price: '42.000–85.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh'], image: 7 },
  { id: 'dn-mist', name: 'Morning Mist', city: 'Đà Nẵng', district: 'Ngũ Hành Sơn', address: '31 Đường Sương Mai, Ngũ Hành Sơn', latitude: 16.0262, longitude: 108.246, rating: 4.6, reviews: 338, popularity: 84, open: '05:30', close: '21:30', price: '35.000–72.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Yên tĩnh'], image: 8 },
  { id: 'dn-pine', name: 'Pine & Pour', city: 'Đà Nẵng', district: 'Cẩm Lệ', address: '18 Đường Thông Reo, Cẩm Lệ', latitude: 16.0126, longitude: 108.1997, rating: 4.4, reviews: 199, popularity: 70, open: '07:00', close: '22:00', price: '32.000–65.000đ', amenities: ['Wi-Fi', 'Chỗ đỗ xe', 'Máy lạnh'], image: 0 },
  { id: 'dn-echo', name: 'Echo Coffee House', city: 'Đà Nẵng', district: 'Thanh Khê', address: '46 Đường Thanh Âm, Thanh Khê', latitude: 16.0702, longitude: 108.1985, rating: 4.5, reviews: 582, popularity: 79, open: '06:30', close: '22:30', price: '34.000–70.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh'], image: 1 },
  { id: 'dn-an', name: 'An Nhiên Garden', city: 'Đà Nẵng', district: 'Liên Chiểu', address: '9 Đường Vườn Mây, Liên Chiểu', latitude: 16.0906, longitude: 108.1542, rating: 4.3, reviews: 426, popularity: 68, open: '06:00', close: '21:30', price: '30.000–62.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Chỗ đỗ xe', 'Pet friendly'], image: 2 },
  { id: 'dn-coral', name: 'Coral Cup', city: 'Đà Nẵng', district: 'Sơn Trà', address: '58 Đường San Hô, Sơn Trà', latitude: 16.0814, longitude: 108.2446, rating: 4.7, reviews: 284, popularity: 88, open: '07:00', close: '23:00', price: '45.000–88.000đ', amenities: ['Wi-Fi', 'Máy lạnh', 'Ngoài trời'], image: 3 },
  { id: 'dn-daylight', name: 'Daylight Desk', city: 'Đà Nẵng', district: 'Hải Châu', address: '12 Đường Ban Ngày, Hải Châu', latitude: 16.0558, longitude: 108.2184, rating: 4.6, reviews: 118, popularity: 75, open: '08:00', close: '21:00', price: '40.000–78.000đ', amenities: ['Wi-Fi', 'Ổ điện', 'Máy lạnh', 'Yên tĩnh'], image: 4 },
  { id: 'dn-drift', name: 'Driftwood Café', city: 'Đà Nẵng', district: 'Ngũ Hành Sơn', address: '66 Đường Cát Mềm, Ngũ Hành Sơn', latitude: 16.0381, longitude: 108.2504, rating: 4.8, reviews: 612, popularity: 94, open: '06:00', close: '22:30', price: '45.000–92.000đ', amenities: ['Wi-Fi', 'Ngoài trời', 'Pet friendly'], image: 5 },
]

const descriptions = [
  'Không gian ấm áp dành cho những buổi trò chuyện chậm rãi và một tách cà phê được pha chỉn chu.',
  'Một góc sáng thoáng, cân bằng giữa nhịp làm việc tập trung và cảm giác thư thái của quán cà phê khu phố.',
  'Phong cách tối giản, nhiều ánh sáng tự nhiên và thực đơn đồ uống lấy cảm hứng từ hạt cà phê Việt Nam.',
]

export const mockCafes: Cafe[] = seeds.map((seed, index) => ({
  id: seed.id,
  name: seed.name,
  description: descriptions[index % descriptions.length],
  city: seed.city,
  district: seed.district,
  address: seed.address,
  latitude: seed.latitude,
  longitude: seed.longitude,
  rating: seed.rating,
  reviewCount: seed.reviews,
  images: [images[seed.image], images[(seed.image + 3) % images.length]],
  openingHours: { open: seed.open, close: seed.close },
  priceRange: seed.price,
  amenities: seed.amenities,
  popularityScore: seed.popularity,
  trend7d: {
    views: 420 + ((index * 137) % 1600),
    saves: 24 + ((index * 29) % 260),
    growthPercent: 8 + ((index * 11) % 62),
  },
  trend30d: {
    views: 1800 + ((index * 431) % 6400),
    saves: 95 + ((index * 73) % 840),
    growthPercent: 5 + ((index * 7) % 42),
  },
}))
