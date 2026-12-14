'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { BTN_GHOST, CARD } from '@/lib/ui';

export default function AdminPanel() {
  const { shops, products, orders, zones, resetDemoData } = useApp();
  const stats = [
    { k: 'ร้านรออนุมัติ', v: shops.filter(s => s.status === 'pending').length, href: '/admin/shops' },
    { k: 'เคลมรอตัดสิน', v: orders.filter(o => o.claim?.status === 'open').length, href: '/admin/disputes' },
    { k: 'ร้านยังไม่มีโซน', v: shops.filter(s => !zones.some(z => z.market === s.market)).length, href: '/admin/zones' },
    { k: 'สินค้าถูกระงับ', v: products.filter(p => p.blocked).length, href: '/admin/products' },
    { k: 'ร้านค้าทั้งหมด', v: shops.length, href: '/admin/shops' },
    { k: 'สินค้าทั้งหมด', v: products.length, href: '/admin/products' },
  ];

  return (
    <div className="px-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">ภาพรวมระบบ</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {stats.map(s => (
          <Link key={s.k} href={s.href} className={CARD}>
            <span className="text-xs text-slate-500 block">{s.k}</span>
            <span className="text-xl font-black text-brand">{s.v}</span>
          </Link>
        ))}
      </div>
      <button onClick={resetDemoData} className={`${BTN_GHOST} bg-white`}>รีเซ็ตข้อมูลตัวอย่างทั้งหมด</button>
    </div>
  );
}
