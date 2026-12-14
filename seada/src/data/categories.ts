import type { Category } from '@/types';

export const CATEGORIES: Category[] = [
  { id: 'auction', label: 'ประมูลสด', icon: 'gavel', color: 'from-sky-500 to-blue-700', badge: 'LIVE' },
  { id: 'fish', label: 'ปลาสวยงาม', icon: 'fish', color: 'from-cyan-500 to-blue-600' },
  { id: 'food', label: 'อาหารตามพันธุ์', icon: 'utensils', color: 'from-cyan-400 to-sky-600' },
  { id: 'meds', label: 'ยาตามอาการ', icon: 'pill', color: 'from-blue-500 to-indigo-600' },
  { id: 'equip', label: 'อุปกรณ์เลี้ยงปลา', icon: 'settings', color: 'from-teal-500 to-emerald-600' },
  { id: 'market', label: 'ร้านในตลาด', icon: 'map-pin', color: 'from-indigo-500 to-purple-600' },
];

export const FISH_SPECIES = ['ทั้งหมด', 'ปลากัด', 'ปลาทอง', 'ปลาคาร์ฟ', 'ปลาหางนกยูง', 'ปลาหมอสี', 'ปลามังกร'];
export const EQUIP_SUBCATS = ['ทั้งหมด', 'กรองน้ำ', 'ปั๊มลม', 'ฮีตเตอร์', 'ตู้ปลา/โหล', 'ชุดตรวจน้ำ'];
