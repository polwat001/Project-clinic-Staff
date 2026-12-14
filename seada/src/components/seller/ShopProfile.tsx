'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { LocateFixed } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import ImagePicker from '@/components/seller/ImagePicker';
import { SELLER_SHOP_ID } from '@/data/seed';
import { zoneFor } from '@/lib/zones';
import { BTN, BTN_GHOST, CARD, INPUT } from '@/lib/ui';
import type { Shop } from '@/types';

const toForm = (s: Shop) => ({
  name: s.name, openHours: s.openHours, zoneLock: s.zoneLock, phone: s.phone ?? '', description: s.description ?? '', image: s.image,
  lat: s.lat?.toString() ?? '', lng: s.lng?.toString() ?? '',
});

export default function ShopProfile() {
  const { zones, shops, setShops, setProducts, setAuctions, triggerToast, resetDemoData } = useApp();
  const shop = shops.find(s => s.id === SELLER_SHOP_ID)!;
  const [form, setForm] = useState(() => toForm(shop));
  const [locating, setLocating] = useState(false);
  const saved = JSON.stringify(toForm(shop));
  // โหลดค่าที่บันทึกไว้เข้าฟอร์มเมื่อข้อมูลในเครื่องมาถึง
  useEffect(() => setForm(JSON.parse(saved)), [saved]);
  const set = (patch: Partial<typeof form>) => setForm(f => ({ ...f, ...patch }));

  const lat = Number(form.lat), lng = Number(form.lng);
  const hasPin = form.lat !== '' && form.lng !== '' && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  const zone = hasPin ? zoneFor(lat, lng, zones) : undefined;

  const locate = () => {
    if (!navigator.geolocation) return triggerToast('อุปกรณ์นี้ไม่รองรับ GPS');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      p => { set({ lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6) }); setLocating(false); },
      () => { triggerToast('อ่านตำแหน่งไม่ได้ กรุณาอนุญาตการเข้าถึงตำแหน่ง หรือกรอกพิกัดเอง'); setLocating(false); },
      { enableHighAccuracy: true, timeout: 10_000 }
    );
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return triggerToast('กรุณากรอกชื่อร้าน');
    const name = form.name.trim();
    const market = hasPin ? (zone?.market ?? 'รอแอดมินจัดโซน') : shop.market;
    const marketLoc = `${market} ${form.zoneLock}`;
    const ok = setShops(prev => prev.map(s => s.id !== SELLER_SHOP_ID ? s : {
      ...s, name, market, zoneManual: hasPin ? false : s.zoneManual, zoneLock: form.zoneLock, openHours: form.openHours, phone: form.phone, description: form.description, image: form.image,
      lat: hasPin ? lat : undefined, lng: hasPin ? lng : undefined, mapCoords: zone?.map ?? (hasPin ? { top: '75%', left: '50%' } : s.mapCoords),
    }));
    if (!ok) return triggerToast('พื้นที่เก็บข้อมูลเต็ม ลองใช้รูปเล็กลง');
    setProducts(prev => prev.map(p => (p.shopId === SELLER_SHOP_ID ? { ...p, shopName: name, marketLoc } : p)));
    setAuctions(prev => prev.map(a => (a.shopId === SELLER_SHOP_ID ? { ...a, shopName: name, marketLoc } : a)));
    triggerToast('บันทึกข้อมูลร้านแล้ว');
  };

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">ข้อมูลร้าน</h1>
      <form onSubmit={save} className={`${CARD} grid sm:grid-cols-2 gap-3`}>
        <div className="sm:col-span-2"><ImagePicker value={form.image} onChange={image => set({ image })} /></div>
        <label className="text-xs font-bold text-slate-700">ชื่อร้าน<input required value={form.name} onChange={e => set({ name: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">เบอร์โทร<input type="tel" value={form.phone} onChange={e => set({ phone: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">เวลาเปิด-ปิด<input value={form.openHours} onChange={e => set({ openHours: e.target.value })} className={INPUT} /></label>
        <label className="text-xs font-bold text-slate-700">ซอย / ล็อก<input value={form.zoneLock} onChange={e => set({ zoneLock: e.target.value })} className={INPUT} /></label>
        <label className="sm:col-span-2 text-xs font-bold text-slate-700">เกี่ยวกับร้าน<textarea rows={3} value={form.description} onChange={e => set({ description: e.target.value })} className={INPUT} /></label>

        <fieldset className="sm:col-span-2 space-y-2 border-t border-slate-100 pt-3">
          <legend className="text-sm font-extrabold">ปักหมุดตำแหน่งร้าน</legend>
          <button type="button" onClick={locate} disabled={locating} className={`${BTN} flex items-center gap-1.5`}>
            <LocateFixed className="w-4 h-4" /> {locating ? 'กำลังหาตำแหน่ง...' : 'ใช้ตำแหน่ง GPS ปัจจุบัน'}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs font-bold text-slate-700">ละติจูด<input inputMode="decimal" value={form.lat} onChange={e => set({ lat: e.target.value })} className={INPUT} /></label>
            <label className="text-xs font-bold text-slate-700">ลองจิจูด<input inputMode="decimal" value={form.lng} onChange={e => set({ lng: e.target.value })} className={INPUT} /></label>
          </div>
          <p className="text-xs text-slate-500">
            ทดลองพิกัดตัวอย่าง:{' '}
            {zones.map(z => (
              <button key={z.id} type="button" onClick={() => set({ lat: String(z.lat), lng: String(z.lng) })} className="underline text-brand font-bold mr-2">{z.market}</button>
            ))}
          </p>
          <p role="status" className={`text-sm font-bold ${zone ? 'text-emerald-700' : 'text-amber-700'}`}>
            {!hasPin ? 'ยังไม่ได้ปักหมุด' : zone ? `โซน: ${zone.market}` : 'อยู่นอกเขตตลาด: รอแอดมินจัดโซน'}
          </p>
        </fieldset>
        <button type="submit" className={`${BTN} sm:col-span-2`}>บันทึกข้อมูลร้าน</button>
      </form>

      <button onClick={resetDemoData} className={`${BTN_GHOST} bg-white`}>รีเซ็ตข้อมูลตัวอย่างทั้งหมด</button>
    </div>
  );
}
