'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { SELLER_SHOP_ID } from '@/data/seed';
import { CARD, baht } from '@/lib/ui';
import type { Order } from '@/types';

const total = (o: Order) => o.items.reduce((s, i) => s + i.price * i.qty, 0);
const short = (d: Date) => d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });

function buckets(mode: 'week' | 'month') {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: mode === 'week' ? 8 : 6 }, (_, i) => {
    const back = (mode === 'week' ? 7 : 5) - i;
    if (mode === 'month') {
      const from = new Date(today.getFullYear(), today.getMonth() - back, 1);
      const to = new Date(today.getFullYear(), today.getMonth() - back + 1, 1);
      return { from: +from, to: +to, label: from.toLocaleDateString('th-TH', { month: 'short' }) };
    }
    // สัปดาห์เริ่มวันจันทร์
    const from = new Date(today);
    from.setDate(today.getDate() - ((today.getDay() + 6) % 7) - back * 7);
    const to = new Date(from);
    to.setDate(from.getDate() + 7);
    return { from: +from, to: +to, label: short(from) };
  });
}

export default function SalesDashboard() {
  const { orders, products, shops } = useApp();
  const status = shops.find(s => s.id === SELLER_SHOP_ID)?.status;
  const [mode, setMode] = useState<'week' | 'month'>('week');

  const mine = orders.filter(o => o.shopId === SELLER_SHOP_ID);
  const sold = mine.filter(o => o.status !== 'cancelled' && o.status !== 'pending');
  const data = buckets(mode).map(b => {
    const list = sold.filter(o => o.createdAt >= b.from && o.createdAt < b.to);
    return { ...b, list, sum: list.reduce((s, o) => s + total(o), 0) };
  });
  const max = Math.max(1, ...data.map(d => d.sum));
  const inRange = data.flatMap(d => d.list);

  const bySku = new Map<string, { title: string; qty: number; sum: number }>();
  inRange.forEach(o =>
    o.items.forEach(i => {
      const row = bySku.get(i.productId) ?? { title: i.title, qty: 0, sum: 0 };
      bySku.set(i.productId, { title: row.title, qty: row.qty + i.qty, sum: row.sum + i.price * i.qty });
    })
  );
  const top = [...bySku.values()].sort((a, b) => b.sum - a.sum).slice(0, 5);

  const stats = [
    { k: mode === 'week' ? 'ยอดขายสัปดาห์นี้' : 'ยอดขายเดือนนี้', v: baht(data[data.length - 1].sum), href: '/orders' },
    { k: 'รอแพ็ก/จัดส่ง', v: mine.filter(o => o.status === 'paid' || o.status === 'packing').length, href: '/orders' },
    { k: 'สินค้าใกล้หมด', v: products.filter(p => p.shopId === SELLER_SHOP_ID && p.active !== false && (p.stock ?? 0) <= 5).length, href: '/products' },
    { k: 'ยอดจากประมูลในช่วง', v: baht(inRange.filter(o => o.source === 'auction').reduce((s, o) => s + total(o), 0)), href: '/manage-auctions' },
  ];

  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-lg font-black text-slate-900">Dashboard</h1>
        <div className="flex gap-1 bg-white rounded-full p-1 border border-slate-200">
          {[
            { id: 'week' as const, label: 'รายสัปดาห์' },
            { id: 'month' as const, label: 'รายเดือน' },
          ].map(t => (
            <button key={t.id} onClick={() => setMode(t.id)} aria-pressed={mode === t.id}
              className={`px-3 py-1.5 rounded-full text-xs font-bold ${mode === t.id ? 'bg-brand text-white' : 'text-slate-600'}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {(status === 'pending' || status === 'suspended') && (
        <p role="alert" className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-sm font-bold text-rose-700">
          {status === 'suspended' ? 'ร้านถูกระงับ' : 'ร้านรออนุมัติ'} ผู้ซื้อจะยังไม่เห็นสินค้าและประมูลของร้าน
        </p>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(s => (
          <Link key={s.k} href={s.href} className={CARD}>
            <span className="text-xs text-slate-500 block">{s.k}</span>
            <span className="text-xl font-black text-brand">{s.v}</span>
          </Link>
        ))}
      </div>

      <div className={CARD}>
        <h2 className="text-sm font-extrabold text-slate-900 mb-3">
          ยอดขาย {mode === 'week' ? '8 สัปดาห์' : '6 เดือน'}ล่าสุด (บาท ไม่รวมค่าส่ง)
        </h2>
        <ul className="flex items-end gap-1.5 sm:gap-3 h-56">
          {data.map(d => (
            <li key={d.from} title={`${d.label}: ${baht(d.sum)} (${d.list.length} ออเดอร์)`} className="flex-1 min-w-0 h-full flex flex-col justify-end items-center">
              <span className="text-[11px] text-slate-600">{d.sum.toLocaleString()}</span>
              <span className="w-full max-w-12 rounded-t-md bg-brand" style={{ height: `${(d.sum / max) * 80}%` }} />
              <span className="text-[11px] text-slate-500 mt-1 whitespace-nowrap">{d.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={CARD}>
        <h2 className="text-sm font-extrabold text-slate-900 mb-2">สินค้าขายดีในช่วงนี้</h2>
        {top.length === 0 && <p className="text-xs text-slate-500">ยังไม่มียอดขาย</p>}
        {top.map(row => (
          <div key={row.title} className="py-2 border-t border-slate-100">
            <div className="flex justify-between gap-3 text-xs">
              <span className="truncate text-slate-800">{row.title}</span>
              <span className="shrink-0 font-bold">{row.qty} ชิ้น • {baht(row.sum)}</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 mt-1.5">
              <div className="h-full rounded-full bg-brand-bright" style={{ width: `${(row.sum / top[0].sum) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
