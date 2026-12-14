'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import ImagePicker from '@/components/seller/ImagePicker';
import { SELLER_SHOP_ID } from '@/data/seed';
import { formatTime } from '@/lib/formatTime';
import { BTN, BTN_GHOST, CARD, INPUT, baht } from '@/lib/ui';

const EMPTY = { title: '', species: 'ปลากัด', price: '990', step: '50', minutes: '10', image: '' };

export default function AuctionManager() {
  const { auctions, setAuctions, shops, closeAuctionEarly, triggerToast } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [tab, setTab] = useState<'live' | 'history'>('live');
  const [openId, setOpenId] = useState('');
  const shop = shops.find(s => s.id === SELLER_SHOP_ID)!;
  const mine = auctions.filter(a => a.shopId === SELLER_SHOP_ID);
  const list = mine.filter(a => (tab === 'live' ? !a.closed : a.closed));
  const set = (patch: Partial<typeof EMPTY>) => setForm(f => ({ ...f, ...patch }));

  const create = (e: FormEvent) => {
    e.preventDefault();
    const price = Number(form.price), step = Number(form.step), minutes = Number(form.minutes);
    if (!form.title.trim() || !(price > 0) || !(step > 0) || !(minutes > 0)) return triggerToast('กรอกชื่อ ราคา ขั้นบิด และระยะเวลาให้ครบ');
    if (!form.image) return triggerToast('กรุณาเลือกรูปปลา');
    const ok = setAuctions(prev => [
      {
        id: `auc-${Date.now()}`, title: form.title.trim(), species: form.species, size: '-', age: '-', gender: '-',
        shopId: shop.id, shopName: shop.name, marketLoc: `${shop.market} ${shop.zoneLock}`,
        currentBid: price, startPrice: price, minStep: step, bidCount: 0, timeLeft: minutes * 60, endsAt: Date.now() + minutes * 60_000,
        image: form.image, bgGradient: 'from-sky-700 via-blue-800 to-slate-900', status: 'live',
        angles: [{ id: 'side', name: 'มุมด้านข้าง', desc: form.title.trim() }],
        bids: [{ user: 'ราคาเปิดประมูล', amount: price, time: 'เมื่อสักครู่' }],
      },
      ...prev,
    ]);
    if (!ok) return triggerToast('พื้นที่เก็บข้อมูลเต็ม ลองใช้รูปเล็กลง');
    setForm(EMPTY);
    setTab('live');
    triggerToast('ลงประมูลแล้ว ผู้ซื้อเห็นในลานประมูลทันที');
  };

  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-black text-slate-900">จัดการประมูล</h1>
        <Link href="/auction" className="text-sm font-bold text-brand">ดูลานประมูล</Link>
      </div>

      <form onSubmit={create} className={`${CARD} grid sm:grid-cols-3 gap-3`}>
        <h2 className="sm:col-span-3 text-sm font-extrabold">ลงรายการประมูลใหม่</h2>
        <label className="sm:col-span-2 text-xs font-bold text-slate-700">ชื่อปลา<input required value={form.title} onChange={e => set({ title: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">พันธุ์<input value={form.species} onChange={e => set({ species: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">ราคาเปิด<input required type="number" min="1" value={form.price} onChange={e => set({ price: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">ขั้นบิดขั้นต่ำ<input required type="number" min="1" value={form.step} onChange={e => set({ step: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">ระยะเวลา (นาที)<input required type="number" min="1" value={form.minutes} onChange={e => set({ minutes: e.target.value })} className={INPUT} /></label>
        <div className="sm:col-span-3"><ImagePicker value={form.image} onChange={image => set({ image })} /></div>
        <button type="submit" className={`${BTN} sm:col-span-3`}>ลงประมูล</button>
      </form>

      <div className="flex gap-1.5">
        {[{ id: 'live' as const, label: 'กำลังประมูล' }, { id: 'history' as const, label: 'ประวัติ' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} aria-pressed={tab === t.id}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border ${tab === t.id ? 'bg-brand text-white border-brand' : 'bg-white text-slate-600 border-slate-200'}`}>
            {t.label} ({mine.filter(a => (t.id === 'live' ? !a.closed : a.closed)).length})
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="text-center text-sm text-slate-500 py-8">ไม่มีรายการ</p>}
      {list.map(a => (
        <div key={a.id} data-auction={a.id} className={`${CARD} space-y-2`}>
          <div className="flex items-center gap-3">
            <img src={a.image} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{a.title}</p>
              <p className="text-xs text-slate-500">เปิด {baht(a.startPrice ?? a.currentBid)} • ล่าสุด {baht(a.currentBid)} • {a.bidCount} บิด</p>
              <p className="text-xs font-bold text-brand">
                {!a.closed ? `เหลือ ${formatTime(a.timeLeft)}` : a.bids[0]?.bidder ? `ผู้ชนะ: ${a.bids[0].user}` : 'ปิดแล้ว ไม่มีผู้ชนะในระบบทดสอบ'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setOpenId(openId === a.id ? '' : a.id)} className={BTN_GHOST}>ประวัติการบิด</button>
            {!a.closed && a.bidCount === 0 && <button onClick={() => closeAuctionEarly(a.id)} className={`${BTN_GHOST} text-rose-600`}>ปิดรอบตอนนี้</button>}
          </div>
          {openId === a.id && (
            <ul className="text-xs text-slate-600 divide-y divide-slate-100">
              {a.bids.map((b, i) => <li key={i} className="flex justify-between py-1.5"><span>{b.user}</span><span>{baht(b.amount)}</span></li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
