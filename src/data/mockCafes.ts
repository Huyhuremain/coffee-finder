import type { Amenity, Cafe } from '../types/cafe'

// All cafes are fictional. City details such as time zone and currency are in cities.ts.

interface CafeSeed {
  id: string
  name: string
  cityId: string
  district: string
  address: string
  latitude: number
  longitude: number
  rating: number
  reviews: number
  popularity: number
  open: string
  close: string
  priceMin: number
  priceMax: number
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
  { id: 'ldn-copper', name: 'Copper Bean Society', cityId: 'london', district: 'Soho', address: '16 Daybreak Lane', latitude: 51.5136, longitude: -0.1339, rating: 4.8, reviews: 1642, popularity: 99, open: '07:00', close: '20:00', priceMin: 4, priceMax: 9, amenities: ['wifi', 'power', 'airConditioning'], image: 3 },
  { id: 'ldn-slow', name: 'Slow Sunday', cityId: 'london', district: 'Hackney', address: '44 Gentle Street', latitude: 51.545, longitude: -0.0553, rating: 4.7, reviews: 885, popularity: 91, open: '07:30', close: '18:30', priceMin: 3, priceMax: 8, amenities: ['wifi', 'outdoor', 'petFriendly'], image: 4 },
  { id: 'ldn-serein', name: 'Serene Workspace', cityId: 'london', district: 'Camden', address: '19 Stillwater Road', latitude: 51.539, longitude: -0.1426, rating: 4.4, reviews: 268, popularity: 76, open: '07:00', close: '21:30', priceMin: 4, priceMax: 10, amenities: ['wifi', 'power', 'airConditioning', 'quiet', 'parking'], image: 8 },
  { id: 'nyc-nomad', name: 'Nomad Brew Lab', cityId: 'new-york', district: 'Brooklyn', address: '41 Lakeside Avenue', latitude: 40.6925, longitude: -73.9875, rating: 4.9, reviews: 188, popularity: 92, open: '06:30', close: '22:00', priceMin: 5, priceMax: 11, amenities: ['wifi', 'power', 'outdoor', 'petFriendly'], image: 3 },
  { id: 'nyc-tide', name: 'Tide & Toast', cityId: 'new-york', district: 'Lower East Side', address: '11 Dreamwharf Street', latitude: 40.715, longitude: -73.9843, rating: 4.6, reviews: 147, popularity: 80, open: '08:00', close: '02:00', priceMin: 4, priceMax: 12, amenities: ['wifi', 'airConditioning'], image: 1 },
  { id: 'nyc-daylight', name: 'Daylight Desk', cityId: 'new-york', district: 'Midtown', address: '12 Noonday Avenue', latitude: 40.7549, longitude: -73.984, rating: 4.6, reviews: 518, popularity: 85, open: '06:00', close: '21:00', priceMin: 4, priceMax: 10, amenities: ['wifi', 'power', 'airConditioning', 'quiet'], image: 4 },
  { id: 'tyo-atelier', name: 'Atelier Kumo', cityId: 'tokyo', district: 'Shibuya', address: '8 Colorlight Alley', latitude: 35.662, longitude: 139.7038, rating: 4.9, reviews: 976, popularity: 97, open: '08:00', close: '22:00', priceMin: 500, priceMax: 1200, amenities: ['wifi', 'power', 'airConditioning', 'quiet'], image: 5 },
  { id: 'tyo-lune', name: 'Lune Corner', cityId: 'tokyo', district: 'Shimokitazawa', address: '21 Moonrise Lane', latitude: 35.6613, longitude: 139.668, rating: 4.3, reviews: 84, popularity: 65, open: '10:00', close: '23:00', priceMin: 450, priceMax: 980, amenities: ['wifi', 'power', 'airConditioning'], image: 6 },
  { id: 'tyo-mist', name: 'Morning Mist', cityId: 'tokyo', district: 'Asakusa', address: '31 Dewdrop Street', latitude: 35.7148, longitude: 139.7967, rating: 4.6, reviews: 338, popularity: 84, open: '05:30', close: '18:30', priceMin: 400, priceMax: 900, amenities: ['wifi', 'outdoor', 'quiet'], image: 8 },
  { id: 'par-roots', name: 'Roots & Rituals', cityId: 'paris', district: 'Le Marais', address: '5 Rue des Herbes Folles', latitude: 48.859, longitude: 2.361, rating: 4.7, reviews: 745, popularity: 93, open: '07:30', close: '20:00', priceMin: 3, priceMax: 8, amenities: ['wifi', 'outdoor'], image: 7 },
  { id: 'par-canopy', name: 'Canopy Coffee', cityId: 'paris', district: 'Montmartre', address: '52 Passage de la Voûte Verte', latitude: 48.8867, longitude: 2.34, rating: 4.6, reviews: 541, popularity: 90, open: '08:00', close: '21:30', priceMin: 3, priceMax: 9, amenities: ['wifi', 'outdoor', 'petFriendly'], image: 7 },
  { id: 'par-velvet', name: 'Velvet Hour', cityId: 'paris', district: 'Saint-Germain', address: '14 Rue du Temps Doux', latitude: 48.853, longitude: 2.333, rating: 4.4, reviews: 402, popularity: 78, open: '08:30', close: '23:30', priceMin: 4, priceMax: 10, amenities: ['wifi', 'airConditioning', 'quiet'], image: 1 },
  { id: 'sao-driftwood', name: 'Driftwood Café', cityId: 'sao-paulo', district: 'Vila Madalena', address: '66 Rua da Areia Macia', latitude: -23.556, longitude: -46.691, rating: 4.8, reviews: 612, popularity: 94, open: '07:00', close: '22:30', priceMin: 12, priceMax: 32, amenities: ['wifi', 'outdoor', 'petFriendly'], image: 5 },
  { id: 'sao-sol', name: 'Casa do Sol', cityId: 'sao-paulo', district: 'Pinheiros', address: '9 Rua das Manhãs', latitude: -23.567, longitude: -46.702, rating: 4.5, reviews: 1130, popularity: 88, open: '06:00', close: '20:00', priceMin: 10, priceMax: 28, amenities: ['wifi', 'parking', 'outdoor', 'airConditioning'], image: 6 },
  { id: 'sao-pine', name: 'Pine & Pour', cityId: 'sao-paulo', district: 'Moema', address: '18 Alameda dos Pinhos', latitude: -23.601, longitude: -46.663, rating: 4.4, reviews: 199, popularity: 70, open: '07:00', close: '19:00', priceMin: 12, priceMax: 30, amenities: ['wifi', 'parking', 'airConditioning'], image: 0 },
  { id: 'hn-amber', name: 'Amber & Oak', cityId: 'hanoi', district: 'Hoàn Kiếm', address: '12 Ngõ Ánh Dương', latitude: 21.0293, longitude: 105.8522, rating: 4.8, reviews: 824, popularity: 96, open: '07:00', close: '22:30', priceMin: 45000, priceMax: 85000, amenities: ['wifi', 'power', 'airConditioning', 'quiet'], image: 0 },
  { id: 'hn-hien', name: 'Hiên Nâu', cityId: 'hanoi', district: 'Đống Đa', address: '9 Ngõ Thơ', latitude: 21.0184, longitude: 105.8294, rating: 4.6, reviews: 1203, popularity: 89, open: '06:30', close: '22:00', priceMin: 35000, priceMax: 70000, amenities: ['wifi', 'power', 'parking'], image: 2 },
  { id: 'hn-gac', name: 'Gác Nắng', cityId: 'hanoi', district: 'Tây Hồ', address: '38 Ngõ Hoa', latitude: 21.0643, longitude: 105.8261, rating: 4.6, reviews: 952, popularity: 87, open: '07:00', close: '23:30', priceMin: 40000, priceMax: 78000, amenities: ['wifi', 'airConditioning', 'outdoor'], image: 8 },
  { id: 'cai-harbor', name: 'Harbor Roastery', cityId: 'cairo', district: 'Zamalek', address: '7 Riverlight Street', latitude: 30.0626, longitude: 31.2197, rating: 4.7, reviews: 731, popularity: 92, open: '08:00', close: '01:00', priceMin: 60, priceMax: 160, amenities: ['wifi', 'power', 'airConditioning'], image: 7 },
  { id: 'cai-echo', name: 'Echo Coffee House', cityId: 'cairo', district: 'Maadi', address: '46 Quiet Palm Road', latitude: 29.9602, longitude: 31.2569, rating: 4.5, reviews: 582, popularity: 79, open: '07:30', close: '23:30', priceMin: 50, priceMax: 140, amenities: ['wifi', 'power', 'airConditioning', 'parking'], image: 1 },
  { id: 'cai-lantern', name: 'Lantern Yard', cityId: 'cairo', district: 'Heliopolis', address: '20 Old Lantern Street', latitude: 30.091, longitude: 31.322, rating: 4.3, reviews: 274, popularity: 68, open: '09:00', close: '02:00', priceMin: 45, priceMax: 130, amenities: ['wifi', 'outdoor', 'parking', 'petFriendly'], image: 2 },
  { id: 'nbo-acacia', name: 'Acacia Brew', cityId: 'nairobi', district: 'Westlands', address: '24 Acacia Shade Road', latitude: -1.2676, longitude: 36.8108, rating: 4.8, reviews: 465, popularity: 95, open: '06:30', close: '21:00', priceMin: 250, priceMax: 650, amenities: ['wifi', 'power', 'parking', 'outdoor'], image: 4 },
  { id: 'nbo-ridge', name: 'Ridge & Roast', cityId: 'nairobi', district: 'Kilimani', address: '33 Highview Lane', latitude: -1.289, longitude: 36.787, rating: 4.6, reviews: 354, popularity: 82, open: '07:00', close: '20:30', priceMin: 220, priceMax: 600, amenities: ['wifi', 'power', 'parking', 'quiet'], image: 0 },
  { id: 'nbo-garden', name: 'Garden Table', cityId: 'nairobi', district: 'Karen', address: '9 Cloudgarden Road', latitude: -1.3197, longitude: 36.7073, rating: 4.5, reviews: 226, popularity: 74, open: '07:30', close: '18:00', priceMin: 300, priceMax: 800, amenities: ['wifi', 'outdoor', 'parking', 'petFriendly'], image: 2 },
  { id: 'syd-salt', name: 'Salt & Sand Coffee', cityId: 'sydney', district: 'Bondi', address: '24 Seabreeze Parade', latitude: -33.8908, longitude: 151.2743, rating: 4.8, reviews: 965, popularity: 98, open: '05:30', close: '16:00', priceMin: 5, priceMax: 12, amenities: ['wifi', 'outdoor', 'petFriendly', 'parking'], image: 6 },
  { id: 'syd-coral', name: 'Coral Cup', cityId: 'sydney', district: 'Manly', address: '58 Reefside Street', latitude: -33.7969, longitude: 151.285, rating: 4.7, reviews: 284, popularity: 88, open: '06:00', close: '15:30', priceMin: 5, priceMax: 13, amenities: ['wifi', 'airConditioning', 'outdoor'], image: 3 },
  { id: 'syd-studio', name: 'Studio Northside', cityId: 'sydney', district: 'Surry Hills', address: '70 Canvas Street', latitude: -33.884, longitude: 151.212, rating: 4.7, reviews: 472, popularity: 86, open: '06:30', close: '17:00', priceMin: 4, priceMax: 11, amenities: ['wifi', 'power', 'airConditioning'], image: 2 },
]

const descriptions = [
  'A warm space made for unhurried conversations and a carefully brewed cup.',
  'A bright, airy corner that balances focused work with the ease of a neighborhood cafe.',
  'A minimalist room with plenty of natural light and a menu built around single-origin beans.',
]

export const mockCafes: Cafe[] = seeds.map((seed, index) => ({
  id: seed.id,
  name: seed.name,
  description: descriptions[index % descriptions.length],
  cityId: seed.cityId,
  district: seed.district,
  address: seed.address,
  latitude: seed.latitude,
  longitude: seed.longitude,
  rating: seed.rating,
  reviewCount: seed.reviews,
  images: [images[seed.image], images[(seed.image + 3) % images.length]],
  openingHours: { open: seed.open, close: seed.close },
  priceMin: seed.priceMin,
  priceMax: seed.priceMax,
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
