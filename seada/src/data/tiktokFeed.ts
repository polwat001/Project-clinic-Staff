import type { FeedVideo } from '@/types';

export const TIKTOK_FEED: FeedVideo[] = [
  {
    id: 'vid-1',
    shopId: 'shop-1',
    shopName: '@SiamBettaRoyal',
    shopBadge: 'ฟาร์มยืนยันตัวตน',
    marketLoc: 'จตุจักร โซน D ซอย 8 ล็อก 12',
    caption: 'เปิดโหลโชว์ฟอร์มสดๆ! ปลากัดฮาล์ฟมูน โค่ย กาแล็กซี่ หางกาง 180° เต็มใบ รอบประมูลกำลังจะปิดในไม่กี่นาที รีบเคาะเลยครับ #ประมูลปลา #ปลากัดสวยงาม',
    likes: '12.4K',
    comments: '348',
    shares: '890',
    image: '/images/betta-halfmoon.jpg',
    bgClass: 'from-sky-950 via-slate-900 to-blue-950',
    anchorType: 'auction',
    auctionId: 'auc-1',
    liveChat: [
      { user: 'คุณธนกฤต', text: 'บิดแล้วครับ 1,850! หางสวยมาก' },
      { user: 'BettaKing', text: 'ขอสู้ต่ออีกไม้ครับ' },
      { user: 'แม่ค้า (Siam Betta)', text: 'ตัวนี้เกล็ดมุกแน่นมากครับ ปิดแล้วแพ็กส่งพรุ่งนี้เช้าเลย' }
    ]
  },
  {
    id: 'vid-2',
    shopId: 'shop-3',
    shopName: '@SiamGoldfishFarm',
    shopBadge: 'ร้านแนะนำ',
    marketLoc: 'ตลาดนัดธนบุรี โซนสัตว์เลี้ยง ล็อก 21',
    caption: 'เทคนิคปั้นวุ้นปลาทองออรันดาให้ฟูสวยและไม่หงายท้อง! ให้อาหารเม็ดจมสูตรโปรตีน 45% วันละ 3 มื้อเล็กๆ กดสั่งในตะกร้ามุมซ้ายได้เลย',
    likes: '8.9K',
    comments: '192',
    shares: '540',
    image: '/images/oranda-pond.jpg',
    bgClass: 'from-amber-950 via-slate-900 to-teal-950',
    anchorType: 'product',
    productId: 'prod-4',
    liveChat: [
      { user: 'คนรักปลาทอง', text: 'ใช้สูตรนี้อยู่ครับ น้ำไม่ขุ่นเลย' },
      { user: 'คุณพลอย', text: 'สั่ง 2 ถุงส่งต่างจังหวัดกี่วันถึงคะ?' },
    ]
  },
  {
    id: 'vid-3',
    shopId: 'shop-2',
    shopName: '@KoiParadiseBanPong',
    shopBadge: 'ฟาร์มยืนยันตัวตน',
    marketLoc: 'ตลาดปลาบ้านโป่ง โซน A ล็อก 04',
    caption: 'ตักโชว์ในอ่างวัดขนาด! โคฮากุ 35 ซม. ผิวขาวจั๊วะ ลายแดงเข้มตัดคม ใครหาปลาลงบ่อต้อนรับปีใหม่ กดปุ่มประมูลด้านล่างได้เลย',
    likes: '19.1K',
    comments: '512',
    shares: '1.2K',
    image: '/images/koi-kohaku-2.jpg',
    bgClass: 'from-cyan-950 via-blue-950 to-slate-900',
    anchorType: 'auction',
    auctionId: 'auc-2',
    liveChat: [
      { user: 'KoiMaster99', text: 'ผิวขาวมากครับตัวนี้' },
      { user: 'คุณเอก', text: 'นัดรับที่ตลาดบ้านโป่งวันเสาร์ได้ไหมครับ?' },
    ]
  }
];
