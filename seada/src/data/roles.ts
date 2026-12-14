import type { Role } from '@/types';

// บัญชีจำลองสำหรับทดสอบเท่านั้น ไม่มีรหัสผ่านและไม่ใช่ระบบยืนยันตัวตนจริง
export const DEMO_ACCOUNTS: { role: Role; label: string; name: string; status: string; detail: string }[] = [
  {
    role: 'buyer',
    label: 'ผู้ซื้อ',
    name: 'คุณธนกฤต (นักสะสมปลาสวยงาม)',
    status: 'สถานะ: ยืนยันตัวตนผู้ประมูลแล้ว',
    detail: 'ดูกระเป๋าเงินมัดจำ การประมูล และคำสั่งซื้อ',
  },
  {
    role: 'seller',
    label: 'ร้านค้า',
    name: 'Siam Betta Royal (Seller Center)',
    status: 'ตำแหน่งในตลาด: จตุจักร โซน D ซอย 8 ล็อก 12',
    detail: 'เปิดรอบประมูลและปักหมุดตำแหน่งร้าน',
  },
  {
    role: 'admin',
    label: 'แอดมิน',
    name: 'ผู้ดูแลตลาด',
    status: 'สิทธิ์: ดูภาพรวมทั้งตลาด',
    detail: 'ดูจำนวนร้าน สินค้า และรอบประมูล',
  },
];
