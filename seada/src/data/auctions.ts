import type { Auction } from '@/types';

export const INITIAL_AUCTIONS: Auction[] = [
  {
    id: 'auc-1',
    title: 'ปลากัดฮาล์ฟมูน โค่ย กาแล็กซี่ เกรดประกวด ฟอร์มเป๊ะ หางกาง 180°',
    species: 'ปลากัด',
    size: '5.8 ซม.',
    age: '4.5 เดือน',
    gender: 'ผู้',
    shopId: 'shop-1',
    shopName: 'Siam Betta Royal Farm',
    marketLoc: 'จตุจักร โซน D ซอย 8 ล็อก 12',
    currentBid: 1850,
    minStep: 50,
    bidCount: 18,
    timeLeft: 145, // 2 นาที 25 วินาที (เข้าโซน Anti-Sniping)
    image: '/images/betta-halfmoon.jpg',
    bgGradient: 'from-sky-600 via-sky-700 to-blue-800',
    status: 'ending_soon',
    angles: [
      { id: 'side', name: 'มุมด้านข้าง', desc: 'โชว์ทรงครีบหางกางเต็ม 180 องศา เกล็ดมุกกระจายทั่วตัว' },
      { id: 'top', name: 'มุมบน (Top View)', desc: 'สันหลังตรงสมดุล ไม่คดงอ ครีบอกซ้ายขวาเท่ากัน' },
      { id: 'swim', name: 'คลิปว่ายจริง', desc: 'ความคึกคัก พองสู้กระจกดีเยี่ยม พร้อมลงสนามหรือทำพ่อพันธุ์' }
    ],
    bids: [
      { user: 'คุณธนกฤต***89', amount: 1850, time: '8 วิที่แล้ว' },
      { user: 'BettaKing_TH', amount: 1800, time: '42 วิที่แล้ว' },
      { user: 'คุณศิริชัย***12', amount: 1700, time: '2 นาทีที่แล้ว' },
    ]
  },
  {
    id: 'auc-2',
    title: 'ปลาคาร์ฟ โคฮากุ (Kohaku) สายเลือดญี่ปุ่น ลาย 3 ตอนคมกริบ',
    species: 'ปลาคาร์ฟ',
    size: '35 ซม.',
    age: '1 ปี 2 เดือน',
    gender: 'เมีย',
    shopId: 'shop-2',
    shopName: 'Koi Paradise บ้านโป่ง',
    marketLoc: 'ตลาดปลาบ้านโป่ง โซน A ล็อก 04',
    currentBid: 6400,
    minStep: 100,
    bidCount: 24,
    timeLeft: 740,
    image: '/images/koi-kohaku.jpg',
    bgGradient: 'from-blue-700 via-blue-800 to-slate-900',
    status: 'live',
    angles: [
      { id: 'top', name: 'มุมบน (Top View)', desc: 'ลายแดง (Hi) ตัดผิวขาวโอโม่ (Shiroji) คมชัดทุกตอน' },
      { id: 'side', name: 'มุมด้านข้าง', desc: 'โครงสร้างลำตัวล่ำ บึกบึน อนาคตโตได้ถึง 70 ซม.+' }
    ],
    bids: [
      { user: 'KoiMaster99', amount: 6400, time: '1 นาทีที่แล้ว' },
      { user: 'คุณณัฐพล***44', amount: 6300, time: '4 นาทีที่แล้ว' },
    ]
  },
  {
    id: 'auc-3',
    title: 'ปลาทองออรันดาหัวสิงห์ 5 สี วุ้นหัวฟูเต็มหน้า ทรงกลมป้อม',
    species: 'ปลาทอง',
    size: '14.5 ซม.',
    age: '8 เดือน',
    gender: 'ไม่ระบุ',
    shopId: 'shop-3',
    shopName: 'สยามโกลด์ฟิช ฟาร์ม',
    marketLoc: 'ตลาดนัดธนบุรี โซนสัตว์เลี้ยง ล็อก 21',
    currentBid: 2300,
    minStep: 50,
    bidCount: 11,
    timeLeft: 520,
    image: '/images/oranda-goldfish.jpg',
    bgGradient: 'from-cyan-600 via-sky-700 to-blue-800',
    status: 'ending_soon',
    angles: [
      { id: 'side', name: 'มุมด้านข้าง', desc: 'วุ้นหัวฟูสมดุล ครีบหางพริ้วสวย ไม่หักไม่งอ' },
      { id: 'swim', name: 'คลิปว่ายจริง', desc: 'การทรงตัวดีเยี่ยม ไม่หงายท้อง กินเก่ง' }
    ],
    bids: [
      { user: 'GoldfishLover', amount: 2300, time: '2 นาทีที่แล้ว' },
    ]
  },
  {
    id: 'auc-4',
    title: 'ปลาหมอสี กัมฟา (Kamfa) โหนกใหญ่ มุกเต็มตัว สีแดงสด',
    species: 'ปลาหมอสี',
    size: '16 ซม.',
    age: '7 เดือน',
    gender: 'ผู้',
    shopId: 'shop-1',
    shopName: 'Siam Betta Royal Farm',
    marketLoc: 'จตุจักร โซน D ซอย 8 ล็อก 12',
    currentBid: 3100,
    minStep: 100,
    bidCount: 9,
    timeLeft: 1850,
    image: '/images/flowerhorn.jpg',
    bgGradient: 'from-cyan-700 via-blue-800 to-indigo-950',
    status: 'upcoming',
    angles: [
      { id: 'side', name: 'มุมด้านข้าง', desc: 'โหนกน้ำตั้งสวย ตาขาว มุกแน่นเต็มหัวและลำตัว' }
    ],
    bids: [
      { user: 'FlowerhornTH', amount: 3100, time: '5 นาทีที่แล้ว' },
    ]
  }
];
