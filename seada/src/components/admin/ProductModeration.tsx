'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { BTN, BTN_GHOST, CARD, INPUT, baht } from '@/lib/ui';

export default function ProductModeration() {
  const { products, setProducts, triggerToast } = useApp();
  const [type, setType] = useState('med');
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState('');
  const [reason, setReason] = useState('');
  const list = products.filter(p => (type === 'all' || p.type === type) && `${p.title} ${p.shopName}`.toLowerCase().includes(query.toLowerCase()));
  const setBlocked = (id: string, blocked?: string) => setProducts(prev => prev.map(p => (p.id === id ? { ...p, blocked } : p)));

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">ตรวจสอบสินค้า</h1>
      <div className="flex gap-2">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="ค้นหาสินค้าหรือร้าน" aria-label="ค้นหาสินค้าหรือร้าน" className={INPUT} />
        <select value={type} onChange={e => setType(e.target.value)} aria-label="กรองหมวด" className={`${INPUT} !w-36 shrink-0`}>
          <option value="med">ยา</option>
          <option value="fish">ปลา</option>
          <option value="food">อาหาร</option>
          <option value="equip">อุปกรณ์</option>
          <option value="all">ทุกหมวด</option>
        </select>
      </div>
      {list.length === 0 && <p className="text-center text-sm text-slate-500 py-8">ไม่มีสินค้า</p>}
      {list.map(p => (
        <div key={p.id} data-product={p.id} className={`${CARD} space-y-2`}>
          <div className="flex flex-wrap items-center gap-3">
            <img src={p.image} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-40">
              <p className="text-sm font-bold line-clamp-1">{p.title}</p>
              <p className="text-xs text-slate-500">{p.shopName} • {baht(p.price)}</p>
              {p.blocked && <p className="text-xs font-bold text-rose-600">ถูกระงับ: {p.blocked}</p>}
            </div>
            {p.blocked ? (
              <button onClick={() => setBlocked(p.id)} className={BTN}>ยกเลิกระงับ</button>
            ) : (
              <button onClick={() => { setTarget(p.id); setReason(''); }} className={`${BTN_GHOST} text-rose-600`}>ระงับ</button>
            )}
          </div>
          {target === p.id && !p.blocked && (
            <form
              onSubmit={e => {
                e.preventDefault();
                if (!reason.trim()) return triggerToast('กรุณาระบุเหตุผล');
                setBlocked(p.id, reason.trim());
                setTarget('');
              }}
              className="flex gap-2"
            >
              <input autoFocus value={reason} onChange={e => setReason(e.target.value)} placeholder="เหตุผลที่ระงับ" aria-label="เหตุผลที่ระงับ" className={INPUT} />
              <button type="submit" className={BTN}>ยืนยัน</button>
              <button type="button" onClick={() => setTarget('')} className={BTN_GHOST}>ปิด</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}
