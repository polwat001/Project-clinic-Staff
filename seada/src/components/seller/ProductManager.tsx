'use client';

import { useState, type FormEvent } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import ImagePicker from '@/components/seller/ImagePicker';
import { SELLER_SHOP_ID } from '@/data/seed';
import { BTN, BTN_GHOST, CARD, INPUT, baht } from '@/lib/ui';
import type { Product } from '@/types';

const TYPES = [
  { id: 'fish', label: 'ปลา' },
  { id: 'food', label: 'อาหาร' },
  { id: 'med', label: 'ยา' },
  { id: 'equip', label: 'อุปกรณ์' },
];
const EMPTY = { id: '', type: 'fish', title: '', price: '', stock: '1', species: 'ทั้งหมด', equipCat: 'กรองน้ำ', specs: '', description: '', variants: '', image: '' };

export default function ProductManager() {
  const { categories, products, setProducts, shops, triggerToast } = useApp();
  const [form, setForm] = useState<typeof EMPTY | null>(null);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [confirmId, setConfirmId] = useState('');

  const shop = shops.find(s => s.id === SELLER_SHOP_ID)!;
  const mine = products.filter(p => p.shopId === SELLER_SHOP_ID);
  const list = mine.filter(p => (typeFilter === 'all' || p.type === typeFilter) && p.title.toLowerCase().includes(query.toLowerCase()));
  const set = (patch: Partial<typeof EMPTY>) => setForm(f => f && { ...f, ...patch });

  const edit = (p: Product) =>
    setForm({ ...EMPTY, id: p.id, type: p.type, title: p.title, price: String(p.price), stock: String(p.stock ?? 0), species: p.species, equipCat: p.equipCat || EMPTY.equipCat, specs: p.specs, description: p.description ?? '', variants: p.variants?.join(', ') ?? '', image: p.image });

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!form) return;
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!form.title.trim() || !(price > 0) || !Number.isInteger(stock) || stock < 0) return triggerToast('กรอกชื่อ ราคา (มากกว่า 0) และสต็อกให้ถูกต้อง');
    if (!form.image) return triggerToast('กรุณาเลือกรูปสินค้า');
    const variants = form.variants.split(',').map(v => v.trim()).filter(Boolean);
    const fields = {
      type: form.type, title: form.title.trim(), price, stock, species: form.species,
      equipCat: form.type === 'equip' ? form.equipCat : '', specs: form.specs, description: form.description,
      image: form.image, isLiveFish: form.type === 'fish', variants: variants.length ? variants : undefined,
    };
    const ok = setProducts(prev =>
      form.id
        ? prev.map(p => (p.id === form.id ? { ...p, ...fields, gallery: p.image === form.image ? p.gallery : undefined, originalPrice: Math.max(p.originalPrice, price) } : p))
        : [{ ...fields, id: `prod-${Date.now()}`, originalPrice: price, sold: 'สินค้าใหม่', rating: '-', reviewCount: 0, shopId: shop.id, shopName: shop.name, marketLoc: `${shop.market} ${shop.zoneLock}`, badge: 'สินค้าใหม่', active: true }, ...prev]
    );
    if (!ok) return triggerToast('พื้นที่เก็บข้อมูลเต็ม ลองใช้รูปเล็กลงหรือลบสินค้าบางรายการ');
    setForm(null);
    triggerToast('บันทึกสินค้าแล้ว');
  };

  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-lg font-black text-slate-900">จัดการสินค้า ({mine.length})</h1>
        <button onClick={() => setForm(EMPTY)} className={`${BTN} flex items-center gap-1`}>
          <Plus className="w-4 h-4" /> เพิ่มสินค้า
        </button>
      </div>

      {form && (
        <form onSubmit={save} className={`${CARD} grid sm:grid-cols-2 gap-3`}>
          <h2 className="sm:col-span-2 text-sm font-extrabold">{form.id ? 'แก้ไขสินค้า' : 'สินค้าใหม่'}</h2>
          <label className="sm:col-span-2 text-xs font-bold text-slate-700">ชื่อสินค้า<input required value={form.title} onChange={e => set({ title: e.target.value })} className={INPUT} /></label>
          <label className="text-xs font-bold text-slate-700">หมวด
            <select value={form.type} onChange={e => set({ type: e.target.value })} className={INPUT}>
              {TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          {form.type === 'equip' ? (
            <label className="text-xs font-bold text-slate-700">ชนิดอุปกรณ์
              <select value={form.equipCat} onChange={e => set({ equipCat: e.target.value })} className={INPUT}>
                {categories.equip.slice(1).map(c => <option key={c}>{c}</option>)}
              </select>
            </label>
          ) : (
            <label className="text-xs font-bold text-slate-700">พันธุ์ปลา
              <select value={form.species} onChange={e => set({ species: e.target.value })} className={INPUT}>
                {categories.species.map(c => <option key={c}>{c}</option>)}
              </select>
            </label>
          )}
          <label className="text-xs font-bold text-slate-700">ราคา (บาท)<input required type="number" min="1" value={form.price} onChange={e => set({ price: e.target.value })} className={INPUT} /></label>
          <label className="text-xs font-bold text-slate-700">สต็อก<input required type="number" min="0" step="1" value={form.stock} onChange={e => set({ stock: e.target.value })} className={INPUT} /></label>
          <label className="sm:col-span-2 text-xs font-bold text-slate-700">ตัวเลือก (คั่นด้วยจุลภาค)<input value={form.variants} onChange={e => set({ variants: e.target.value })} className={INPUT} /></label>
          <label className="sm:col-span-2 text-xs font-bold text-slate-700">จุดเด่นสั้นๆ<input value={form.specs} onChange={e => set({ specs: e.target.value })} className={INPUT} /></label>
          <label className="sm:col-span-2 text-xs font-bold text-slate-700">รายละเอียด<textarea rows={3} value={form.description} onChange={e => set({ description: e.target.value })} className={INPUT} /></label>
          <div className="sm:col-span-2"><ImagePicker value={form.image} onChange={image => set({ image })} /></div>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className={BTN}>บันทึก</button>
            <button type="button" onClick={() => setForm(null)} className={BTN_GHOST}>ยกเลิก</button>
          </div>
        </form>
      )}

      <div className="flex gap-2">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="ค้นหาสินค้าในร้าน" aria-label="ค้นหาสินค้าในร้าน" className={INPUT} />
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} aria-label="กรองหมวด" className={`${INPUT} !w-36 shrink-0`}>
          <option value="all">ทุกหมวด</option>
          {TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </div>

      {list.length === 0 && <p className="text-center text-sm text-slate-500 py-8">ไม่มีสินค้า</p>}
      {list.map(p => (
        <div key={p.id} data-product={p.id} className={`${CARD} flex flex-wrap items-center gap-3`}>
          <img src={p.image} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
          <div className="flex-1 min-w-40">
            <p className="text-sm font-bold text-slate-900 line-clamp-1">{p.title}</p>
            <p className="text-xs text-slate-500">{baht(p.price)} • สต็อก <span className={(p.stock ?? 0) <= 5 ? 'text-rose-600 font-bold' : ''}>{p.stock ?? 0}</span></p>
            {p.blocked && <p className="text-xs font-bold text-rose-600">แอดมินระงับ: {p.blocked}</p>}
          </div>
          <button role="switch" aria-checked={p.active !== false}
            onClick={() => setProducts(prev => prev.map(x => (x.id === p.id ? { ...x, active: x.active === false } : x)))}
            className={`px-3 py-1.5 rounded-full text-xs font-bold ${p.active === false ? 'bg-slate-200 text-slate-600' : 'bg-emerald-100 text-emerald-700'}`}>
            {p.active === false ? 'ปิดขาย' : 'เปิดขาย'}
          </button>
          <button onClick={() => edit(p)} aria-label={`แก้ไข ${p.title}`} className={BTN_GHOST}><Pencil className="w-4 h-4" /></button>
          {confirmId === p.id ? (
            <span className="flex gap-1">
              <button onClick={() => { setProducts(prev => prev.map(x => (x.id === p.id ? { ...x, deleted: true } : x))); triggerToast('ลบสินค้าแล้ว'); }} className="px-3 py-2 rounded-xl bg-rose-600 text-white text-sm font-bold">ยืนยันลบ</button>
              <button onClick={() => setConfirmId('')} className={BTN_GHOST}>ไม่ลบ</button>
            </span>
          ) : (
            <button onClick={() => setConfirmId(p.id)} aria-label={`ลบ ${p.title}`} className={`${BTN_GHOST} text-rose-600`}><Trash2 className="w-4 h-4" /></button>
          )}
        </div>
      ))}
    </div>
  );
}
