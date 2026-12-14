'use client';

import { Plus, MapPin, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Product } from '@/types';

interface ProductGridProps {
  title?: string;
  products?: Product[]; // ไม่ส่งมา = สินค้าตามตัวกรองหน้าแรก
}

export default function ProductGrid({ title = 'สินค้าแนะนำสำหรับคุณ', products }: ProductGridProps) {
  const { canBuy, openProductDetail, addToCart, filteredProducts } = useApp();
  const items = products ?? filteredProducts;

  return (
    <div className="px-3 pt-2">
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-base font-black text-slate-900">
          {title} ({items.length})
        </span>
        <span className="text-xs text-slate-500">กดเพื่อดูรายละเอียด & รีวิว</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4">
        {items.map(prod => (
          <div
            key={prod.id}
            onClick={() => openProductDetail(prod)}
            className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 shadow-xs flex flex-col justify-between cursor-pointer hover:border-brand transition"
          >
            <div>
              {/* Thumbnail */}
              <div className="aspect-square bg-slate-100 relative overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-1.5 left-1.5 text-[11px] font-extrabold px-1.5 py-0.5 rounded text-white ${
                    prod.isLiveFish ? 'bg-rose-600' : 'bg-teal-600'
                  }`}
                >
                  {prod.badge}
                </span>
              </div>

              {/* Info */}
              <div className="p-3">
                <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug min-h-10">
                  {prod.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{prod.specs}</p>

                <div className="flex items-baseline gap-1.5 mt-1.5">
                  <span className="text-lg font-black text-brand">฿{prod.price}</span>
                  <span className="text-xs text-slate-400 line-through">฿{prod.originalPrice}</span>
                </div>
              </div>
            </div>

            <div className="px-3 pb-3 gap-2 flex items-center justify-between">
              <div className="text-[11px] text-slate-500 truncate max-w-[70%]">
                <span className="flex items-center gap-0.5 truncate">
                  <MapPin className="w-2.5 h-2.5 text-brand shrink-0" />
                  <span className="truncate">{prod.marketLoc.split(' ')[0]}</span>
                </span>
                <span className="flex items-center gap-0.5 mt-0.5">
                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400 shrink-0" />
                  {prod.rating} • {prod.sold}
                </span>
              </div>
              {canBuy && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(prod, 'delivery');
                  }}
                  className="w-10 h-10 shrink-0 rounded-full bg-brand/10 hover:bg-brand text-brand hover:text-white flex items-center justify-center transition"
                  title="เพิ่มลงตะกร้า"
                >
                  <Plus className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
