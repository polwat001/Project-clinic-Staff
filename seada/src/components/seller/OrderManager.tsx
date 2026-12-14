'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { SELLER_SHOP_ID } from '@/data/seed';
import { CLAIM_LABEL, STATUS_LABEL, nextStatus } from '@/lib/orderStatus';
import { BTN, BTN_GHOST, CARD, INPUT, baht } from '@/lib/ui';
import type { Order, OrderStatus } from '@/types';

export default function OrderManager() {
  const { orders, setOrders, setProducts, triggerToast } = useApp();
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');
  const [limit, setLimit] = useState(10);

  const mine = orders.filter(o => o.shopId === SELLER_SHOP_ID);
  const list = mine.filter(o => filter === 'all' || o.status === filter);
  const patch = (id: string, p: Partial<Order>) => setOrders(prev => prev.map(o => (o.id === id ? { ...o, ...p } : o)));

  const advance = (o: Order) => {
    const next = nextStatus(o);
    if (!next) return;
    if (next === 'shipped' && !o.tracking.trim()) return triggerToast('กรอกเลขพัสดุก่อนจัดส่ง');
    patch(o.id, { status: next });
  };
  const cancel = (o: Order) => {
    patch(o.id, { status: 'cancelled' });
    setProducts(prev => prev.map(p => ({ ...p, stock: (p.stock ?? 0) + o.items.filter(i => i.productId === p.id).reduce((n, i) => n + i.qty, 0) })));
    triggerToast(`ยกเลิก ${o.id} และคืนสต็อกแล้ว`);
  };

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">คำสั่งซื้อ</h1>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {(['all', ...Object.keys(STATUS_LABEL)] as (OrderStatus | 'all')[]).map(s => (
          <button key={s} onClick={() => { setFilter(s); setLimit(10); }} aria-pressed={filter === s}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 border ${filter === s ? 'bg-brand text-white border-brand' : 'bg-white text-slate-600 border-slate-200'}`}>
            {s === 'all' ? 'ทั้งหมด' : STATUS_LABEL[s]} ({s === 'all' ? mine.length : mine.filter(o => o.status === s).length})
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="text-center text-sm text-slate-500 py-8">ไม่มีคำสั่งซื้อ</p>}
      {list.slice(0, limit).map(o => {
        const next = nextStatus(o);
        return (
          <div key={o.id} data-order={o.id} className={`${CARD} space-y-2`}>
            <div className="flex justify-between gap-2 text-sm">
              <span className="font-extrabold">{o.id} • {o.buyerName}</span>
              <span className="text-xs font-bold text-brand bg-sky-50 px-2 py-0.5 rounded shrink-0">{STATUS_LABEL[o.status]}</span>
            </div>
            <p className="text-xs text-slate-500">
              {new Date(o.createdAt).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })} • {o.pickup ? 'นัดรับหน้าร้าน' : 'จัดส่ง'}{o.source === 'auction' && ' • จากประมูล'}
            </p>
            {o.claim && <p className="text-xs font-bold text-rose-600">เคลม: {o.claim.reason} ({CLAIM_LABEL[o.claim.status]}){o.claim.note && ` • ${o.claim.note}`}</p>}
            {o.items.map((i, n) => (
              <div key={n} className="flex items-center gap-2 text-xs">
                <img src={i.image} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                <span className="flex-1 min-w-0 truncate">{i.title} ({i.variant}) x{i.qty}</span>
                <span className="font-bold">{baht(i.price * i.qty)}</span>
              </div>
            ))}
            {!o.pickup && (o.status === 'packing' || o.tracking) && (
              <input value={o.tracking} disabled={o.status !== 'packing'} onChange={e => patch(o.id, { tracking: e.target.value })} placeholder="เลขพัสดุ" aria-label="เลขพัสดุ" className={INPUT} />
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-sm font-black">รวม {baht(o.items.reduce((s, i) => s + i.price * i.qty, o.shipping))}</span>
              <span className="flex gap-2">
                {(o.status === 'pending' || o.status === 'paid' || o.status === 'packing') && <button onClick={() => cancel(o)} className={`${BTN_GHOST} text-rose-600`}>ยกเลิก</button>}
                {next && <button onClick={() => advance(o)} className={BTN}>เปลี่ยนเป็น “{STATUS_LABEL[next]}”</button>}
              </span>
            </div>
          </div>
        );
      })}
      {list.length > limit && <button onClick={() => setLimit(n => n + 10)} className={`${BTN_GHOST} w-full bg-white`}>ดูเพิ่ม</button>}
    </div>
  );
}
