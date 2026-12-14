import { Home, Play, Gavel, MapPin, User, Store, LayoutDashboard, Users, Package, ClipboardList, MessageCircle, BadgeCheck, ShieldCheck, Tags, Scale } from 'lucide-react';
import type { Role } from '@/types';

// เมนูของแต่ละบทบาท (หน้าที่เข้าได้ = เมนู + EXTRA_PAGES)
export const ROLE_NAV: Record<Role, { href: string; label: string; icon: typeof Home }[]> = {
  buyer: [
    { href: '/', label: 'หน้าแรก', icon: Home },
    { href: '/clips', label: 'คลิป & ไลฟ์', icon: Play },
    { href: '/auction', label: 'ประมูลปลา', icon: Gavel },
    { href: '/market', label: 'ร้านในตลาด', icon: MapPin },
    { href: '/me', label: 'ฉัน', icon: User },
  ],
  seller: [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/products', label: 'จัดการสินค้า', icon: Package },
    { href: '/orders', label: 'คำสั่งซื้อ', icon: ClipboardList },
    { href: '/manage-auctions', label: 'จัดการประมูล', icon: Gavel },
    { href: '/me', label: 'ข้อมูลร้าน', icon: Store },
    { href: '/chat', label: 'แชท', icon: MessageCircle },
    { href: '/clips', label: 'คลิป & ไลฟ์', icon: Play },
  ],
  admin: [
    { href: '/', label: 'ภาพรวม', icon: LayoutDashboard },
    { href: '/admin/shops', label: 'อนุมัติร้าน', icon: BadgeCheck },
    { href: '/admin/products', label: 'ตรวจสินค้า', icon: ShieldCheck },
    { href: '/admin/disputes', label: 'ข้อพิพาท', icon: Scale },
    { href: '/admin/zones', label: 'โซนตลาด', icon: MapPin },
    { href: '/admin/categories', label: 'หมวดหมู่', icon: Tags },
    { href: '/auction', label: 'การประมูล', icon: Gavel },
    { href: '/market', label: 'ร้านค้า', icon: MapPin },
    { href: '/me', label: 'สมาชิก', icon: Users },
  ],
};

const EXTRA_PAGES: Record<Role, string[]> = {
  buyer: ['/food', '/meds', '/chat', '/credits'],
  seller: ['/auction', '/credits'],
  admin: ['/credits'],
};

export const canVisit = (role: Role, path: string) =>
  ROLE_NAV[role].some(item => item.href === path) || EXTRA_PAGES[role].includes(path);
