'use client';

import { useState } from 'react';
import { Utensils } from 'lucide-react';
import ProductGrid from '@/components/home/ProductGrid';
import { FOOD_GUIDES } from '@/data/guides';
import { useApp } from '@/context/AppContext';

export default function FoodGuide() {
  const { visibleProducts } = useApp();
  const [species, setSpecies] = useState(FOOD_GUIDES[0].species);
  const guide = FOOD_GUIDES.find(g => g.species === species) ?? FOOD_GUIDES[0];
  const products = visibleProducts.filter(p => p.type === 'food' && p.species === guide.species);

  return (
    <div className="space-y-2.5">
      <div className="bg-white p-3 shadow-xs">
        <h1 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
          <Utensils className="w-4 h-4 text-brand" /> ปลาของคุณคือพันธุ์ไหน
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">เลือกพันธุ์ปลา แล้วดูวิธีให้อาหารและอาหารที่เหมาะ</p>
        <div className="flex gap-1.5 overflow-x-auto pb-1 mt-2.5">
          {FOOD_GUIDES.map(g => (
            <button
              key={g.species}
              onClick={() => setSpecies(g.species)}
              aria-pressed={g.species === guide.species}
              className={`px-2.5 py-1 rounded-full text-xs font-bold shrink-0 border transition ${
                g.species === guide.species
                  ? 'bg-brand text-white border-brand'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
              }`}
            >
              {g.species}
            </button>
          ))}
        </div>
      </div>

      <div className="px-3">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2.5">
          <h2 className="text-xs font-extrabold text-slate-900">คู่มือให้อาหาร{guide.species}</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {[
              { k: 'โปรตีนที่เหมาะ', v: guide.protein },
              { k: 'ความถี่', v: guide.frequency },
              { k: 'รูปแบบอาหาร', v: guide.form },
              { k: 'เคล็ดลับ', v: guide.tip },
            ].map(row => (
              <div key={row.k} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <dt className="text-xs font-bold text-slate-500">{row.k}</dt>
                <dd className="text-slate-800 mt-0.5">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {products.length > 0 ? (
        <ProductGrid title={`อาหารสำหรับ${guide.species}`} products={products} />
      ) : (
        <p className="text-center text-xs text-slate-500 py-10">ยังไม่มีอาหารสำหรับ{guide.species}ในตลาด</p>
      )}
    </div>
  );
}
