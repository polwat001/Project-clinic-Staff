import type { Shop } from '@/types';

export const MARKET_SHOPS: Shop[] = [
  {
    id: 'shop-1',
    name: 'Siam Betta Royal Farm',
    market: 'ตลาดนัดจตุจักร (โซนปลาสวยงาม)',
    zoneLock: 'โซน D ซอย 8 ล็อก 12–14',
    openHours: 'เปิดทุกวัน 09:30 - 18:30 น. (พุธ-พฤหัส เปิดถึง 21:00 น.)',
    distance: '1.8 กม.',
    rating: '4.9',
    reviewsTotal: '4.2พัน',
    productCount: 38,
    responseRate: '99%',
    followers: '18.5K',
    verified: true,
    pickupAvailable: true,
    image: '/images/betta-halfmoon.jpg',
    mapCoords: { top: '35%', left: '30%' },
    blogs: [
      { id: 'b1', title: 'วิธีเทียบน้ำปลากัดใหม่ก่อนลงโหล ไม่ให้หางลีบหรือช็อกน้ำ', readTime: '3 นาที' },
      { id: 'b2', title: 'สูตรหมักใบหูกวางเข้มข้น ช่วยเร่งสีและสมานแผลครีบ', readTime: '4 นาที' }
    ]
  },
  {
    id: 'shop-2',
    name: 'Koi Paradise บ้านโป่ง',
    market: 'ตลาดปลาสวยงามบ้านโป่ง (ราชบุรี)',
    zoneLock: 'โซน A อาคาร 1 ล็อก 04–06',
    openHours: 'เปิดทุกวัน 08:00 - 17:30 น.',
    distance: '68 กม.',
    rating: '5.0',
    reviewsTotal: '6.1พัน',
    productCount: 54,
    responseRate: '98%',
    followers: '24.2K',
    verified: true,
    pickupAvailable: true,
    image: '/images/koi-kohaku-2.jpg',
    mapCoords: { top: '62%', left: '28%' },
    blogs: [
      { id: 'b3', title: 'การคำนวณขนาดบ่อกรองและปั๊มน้ำสำหรับบ่อปลาคาร์ฟมือใหม่', readTime: '5 นาที' }
    ]
  },
  {
    id: 'shop-3',
    name: 'สยามโกลด์ฟิช ฟาร์ม',
    market: 'ตลาดนัดธนบุรี (สนามหลวง 2)',
    zoneLock: 'โซนสัตว์เลี้ยง ซอย 4 ล็อก 21',
    openHours: 'เปิดทุกวัน 09:00 - 18:00 น.',
    distance: '12.4 กม.',
    rating: '4.8',
    reviewsTotal: '3.4พัน',
    productCount: 29,
    responseRate: '97%',
    followers: '9.7K',
    verified: true,
    pickupAvailable: true,
    image: '/images/oranda-pond.jpg',
    mapCoords: { top: '48%', left: '68%' },
    blogs: [
      { id: 'b4', title: 'เช็กลิสต์แก้ปัญหาปลาทองเสียการทรงตัว (หงายท้อง) เบื้องต้น', readTime: '3 นาที' }
    ]
  },
  {
    id: 'shop-4',
    name: 'AquaGear Pro อุปกรณ์ครบวงจร',
    market: 'ตลาดนัดจตุจักร (โซนปลาสวยงาม)',
    zoneLock: 'โซน B ซอย 3 ล็อก 08–10',
    openHours: 'เปิดทุกวัน 09:00 - 19:00 น.',
    distance: '1.9 กม.',
    rating: '4.9',
    reviewsTotal: '8.7พัน',
    productCount: 92,
    responseRate: '99%',
    followers: '31.0K',
    verified: true,
    pickupAvailable: true,
    image: '/images/fish-shop.jpg',
    mapCoords: { top: '30%', left: '55%' },
    blogs: [
      { id: 'b5', title: 'วิธีอ่านค่าชุดตรวจน้ำ pH / แอมโมเนีย / ไนไตรท์ ให้เข้าใจง่ายใน 2 นาที', readTime: '4 นาที' }
    ]
  }
];
