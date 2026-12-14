'use client';

import { useState, type FormEvent } from 'react';
import { useApp } from '@/context/AppContext';
import { BTN, BTN_GHOST, CARD, INPUT } from '@/lib/ui';
import type { Zone } from '@/types';

const EMPTY = { id: '', market: '', lat: '', lng: '', radiusKm: '1.5' };

export default function ZoneManager() {
  const { zones, shops, saveZones, assignZone, triggerToast } = useApp();
  const [form, setForm] = useState(EMPTY);
  const set = (patch: Partial<typeof EMPTY>) => setForm(f => ({ ...f, ...patch }));
  const unzoned = shops.filter(s => !zones.some(z => z.market === s.market));

  const save = (e: FormEvent) => {
    e.preventDefault();
    const lat = Number(form.lat), lng = Number(form.lng), radiusKm = Number(form.radiusKm), market = form.market.trim();
    if (!market || form.lat === '' || form.lng === '' || !(Math.abs(lat) <= 90) || !(Math.abs(lng) <= 180) || !(radiusKm > 0)) return triggerToast('กรอกชื่อ พิกัด และรัศมีให้ถูกต้อง');
    if (zones.some(z => z.market === market && z.id !== form.id)) return triggerToast('มีโซนชื่อนี้แล้ว');
    const old = zones.find(z => z.id === form.id);
    const zone: Zone = { id: form.id || `zone-${Date.now()}`, market, lat, lng, radiusKm, map: old?.map ?? { top: '75%', left: '50%' } };
    saveZones(old ? zones.map(z => (z.id === zone.id ? zone : z)) : [...zones, zone], old && { from: old.market, to: market });
    setForm(EMPTY);
    triggerToast('บันทึกโซนและจัดกลุ่มร้านใหม่แล้ว');
  };

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">โซนตลาด</h1>
      <form onSubmit={save} className={`${CARD} grid grid-cols-2 sm:grid-cols-4 gap-2`}>
        <h2 className="col-span-full text-sm font-extrabold">{form.id ? 'แก้ไขโซน' : 'เพิ่มโซนใหม่'}</h2>
        <label className="col-span-full text-xs font-bold text-slate-700">ชื่อตลาด<input value={form.market} onChange={e => set({ market: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">ละติจูด<input inputMode="decimal" value={form.lat} onChange={e => set({ lat: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">ลองจิจูด<input inputMode="decimal" value={form.lng} onChange={e => set({ lng: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">รัศมี (กม.)<input inputMode="decimal" value={form.radiusKm} onChange={e => set({ radiusKm: e.target.value })} className={INPUT} /></label>
        <div className="flex items-end gap-2">
          <button type="submit" className={BTN}>บันทึก</button>
          {form.id && <button type="button" onClick={() => setForm(EMPTY)} className={BTN_GHOST}>ยกเลิก</button>}
        </div>
      </form>

      {zones.map(z => (
        <div key={z.id} data-zone={z.id} className={`${CARD} flex flex-wrap items-center gap-2`}>
          <div className="flex-1 min-w-40">
            <p className="text-sm font-bold">{z.market}</p>
            <p className="text-xs text-slate-500">{z.lat}, {z.lng} • รัศมี {z.radiusKm} กม. • {shops.filter(s => s.market === z.market).length} ร้าน</p>
          </div>
          <button onClick={() => setForm({ id: z.id, market: z.market, lat: String(z.lat), lng: String(z.lng), radiusKm: String(z.radiusKm) })} className={BTN_GHOST}>แก้ไข</button>
          <button onClick={() => saveZones(zones.filter(x => x.id !== z.id))} className={`${BTN_GHOST} text-rose-600`}>ลบ</button>
        </div>
      ))}

      <div className={`${CARD} space-y-2`}>
        <h2 className="text-sm font-extrabold">ร้านที่ยังไม่อยู่ในโซน ({unzoned.length})</h2>
        {unzoned.map(s => (
          <label key={s.id} className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold">{s.name} <span className="font-normal text-slate-500">({s.market})</span></span>
            <select value="" onChange={e => e.target.value && assignZone(s.id, e.target.value)} aria-label={`จัดโซนให้ ${s.name}`} className={`${INPUT} !w-52`}>
              <option value="">เลือกโซน...</option>
              {zones.map(z => <option key={z.id} value={z.market}>{z.market}</option>)}
            </select>
          </label>
        ))}
      </div>
    </div>
  );
}
