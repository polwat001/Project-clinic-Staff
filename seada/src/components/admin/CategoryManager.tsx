'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { BTN, CARD, INPUT } from '@/lib/ui';

export default function CategoryManager() {
  const { categories, setCategories, products, triggerToast } = useApp();
  const [draft, setDraft] = useState({ species: '', equip: '' });
  const groups = [
    { key: 'species' as const, title: 'พันธุ์ปลา', used: (name: string) => products.filter(p => p.species === name).length },
    { key: 'equip' as const, title: 'ชนิดอุปกรณ์', used: (name: string) => products.filter(p => p.equipCat === name).length },
  ];

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">หมวดหมู่สินค้า</h1>
      {groups.map(g => (
        <div key={g.key} data-group={g.key} className={`${CARD} space-y-2`}>
          <h2 className="text-sm font-extrabold">{g.title}</h2>
          {categories[g.key].slice(1).map(name => (
            <div key={name} className="flex items-center justify-between gap-2 text-sm border-t border-slate-100 pt-2">
              <span>{name} <span className="text-xs text-slate-500">({g.used(name)} สินค้า)</span></span>
              <button
                aria-label={`ลบ ${name}`}
                onClick={() => {
                  if (g.used(name)) return triggerToast('ลบไม่ได้ ยังมีสินค้าในหมวดนี้');
                  setCategories(prev => ({ ...prev, [g.key]: prev[g.key].filter(c => c !== name) }));
                }}
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          <form
            onSubmit={e => {
              e.preventDefault();
              const name = draft[g.key].trim();
              if (!name || categories[g.key].includes(name)) return triggerToast('กรอกชื่อที่ยังไม่มีในรายการ');
              setCategories(prev => ({ ...prev, [g.key]: [...prev[g.key], name] }));
              setDraft(d => ({ ...d, [g.key]: '' }));
            }}
            className="flex gap-2"
          >
            <input value={draft[g.key]} onChange={e => setDraft(d => ({ ...d, [g.key]: e.target.value }))} placeholder={`เพิ่ม${g.title}`} aria-label={`เพิ่ม${g.title}`} className={INPUT} />
            <button type="submit" className={BTN}>เพิ่ม</button>
          </form>
        </div>
      ))}
    </div>
  );
}
