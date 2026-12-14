'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { BTN, BTN_GHOST, CARD, INPUT, baht } from '@/lib/ui';
import { CLAIM_LABEL } from '@/lib/orderStatus';

export default function DisputeManager() {
  const { orders, setOrders, shops } = useApp();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const list = orders.filter(o => o.claim).sort((a, b) => Number(b.claim!.status === 'open') - Number(a.claim!.status === 'open'));

  const resolve = (id: string, status: 'refunded' | 'rejected') =>
    setOrders(prev =>
      prev.map(o => (o.id === id && o.claim ? { ...o, status: status === 'refunded' ? 'cancelled' : o.status, claim: { ...o.claim, status, note: notes[id]?.trim() ?? '' } } : o))
    );

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">ข้อพิพาทและการเคลม</h1>
      {list.length === 0 && <p className="text-center text-sm text-slate-500 py-8">ยังไม่มีการเคลม</p>}
      {list.map(o => (
        <div key={o.id} data-order={o.id} className={`${CARD} space-y-2 text-xs`}>
          <div className="flex justify-between gap-2 text-sm">
            <span className="font-extrabold">{o.id} • {o.buyerName}</span>
            <span className="text-xs font-bold text-brand">{CLAIM_LABEL[o.claim!.status]}</span>
          </div>
          <p className="text-slate-500">{shops.find(s => s.id === o.shopId)?.name} • {o.items.map(i => `${i.title} x${i.qty}`).join(', ')} • {baht(o.items.reduce((s, i) => s + i.price * i.qty, o.shipping))}</p>
          <p className="text-sm">เหตุผล: {o.claim!.reason}</p>
          {o.claim!.status === 'open' ? (
            <>
              <input value={notes[o.id] ?? ''} onChange={e => setNotes(n => ({ ...n, [o.id]: e.target.value }))} placeholder="หมายเหตุถึงผู้ซื้อและร้าน" aria-label="หมายเหตุ" className={INPUT} />
              <div className="flex gap-2">
                <button onClick={() => resolve(o.id, 'refunded')} className={BTN}>คืนเงิน (จำลอง)</button>
                <button onClick={() => resolve(o.id, 'rejected')} className={`${BTN_GHOST} text-rose-600`}>ปฏิเสธการเคลม</button>
              </div>
            </>
          ) : (
            o.claim!.note && <p className="text-slate-500">หมายเหตุ: {o.claim!.note}</p>
          )}
        </div>
      ))}
    </div>
  );
}
