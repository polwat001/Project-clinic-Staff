'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CLAIM_LABEL, STATUS_LABEL } from '@/lib/orderStatus';
import { BTN, CARD, baht } from '@/lib/ui';

export default function MyOrders() {
  const { orders, setOrders, buyerKey, openChat } = useApp();
  const [claimId, setClaimId] = useState('');
  const [reason, setReason] = useState('');
  const mine = orders.filter(o => o.buyerKey === buyerKey).slice(0, 8);

  return (
    <div className={`${CARD} space-y-2`}>
      <h3 className="text-sm font-extrabold">คำสั่งซื้อล่าสุด</h3>
      {mine.length === 0 && <p className="text-xs text-slate-500">ยังไม่มีคำสั่งซื้อ</p>}
      {mine.map(o => (
        <div key={o.id} className="border-t border-slate-100 pt-2 text-xs space-y-1.5">
          <div className="flex justify-between gap-2">
            <span className="truncate font-bold">{o.id} • {o.items[0].title}</span>
            <span className="shrink-0 text-brand font-bold">{STATUS_LABEL[o.status]}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">{baht(o.items.reduce((s, i) => s + i.price * i.qty, o.shipping))}{o.tracking && ` • พัสดุ ${o.tracking}`}</span>
            <span className="flex gap-2">
              {!o.claim && (o.status === 'shipped' || o.status === 'ready' || o.status === 'done') && (
                <button onClick={() => { setClaimId(o.id); setReason(''); }} className="text-rose-600 font-bold">แจ้งเคลม</button>
              )}
              <button onClick={() => openChat(o.shopId)} className="text-brand font-bold">แชทร้าน</button>
              {o.status === 'pending' && (
                <button onClick={() => setOrders(prev => prev.map(x => (x.id === o.id ? { ...x, status: 'paid' } : x)))} className={`${BTN} py-1 text-xs`}>ชำระเงิน (จำลอง)</button>
              )}
            </span>
          </div>
          {o.claim && <p className="font-bold text-rose-600">เคลม: {CLAIM_LABEL[o.claim.status]}{o.claim.note && ` • ${o.claim.note}`}</p>}
          {claimId === o.id && !o.claim && (
            <form
              onSubmit={e => {
                e.preventDefault();
                if (!reason.trim()) return;
                setOrders(prev => prev.map(x => (x.id === o.id ? { ...x, claim: { reason: reason.trim(), status: 'open', note: '' } } : x)));
                setClaimId('');
              }}
              className="flex gap-2"
            >
              <input required autoFocus value={reason} onChange={e => setReason(e.target.value)} placeholder="เช่น ปลาตายระหว่างขนส่ง" aria-label="เหตุผลการเคลม" className="flex-1 min-w-0 px-3 py-1.5 rounded-xl border border-slate-300" />
              <button type="submit" className={`${BTN} py-1 text-xs`}>ส่ง</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}
