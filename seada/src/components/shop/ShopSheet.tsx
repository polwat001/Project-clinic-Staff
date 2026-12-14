'use client';

import { ShieldCheck, X, MapPin, Clock, FileText } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ShopSheet() {
  const { visibleProducts: catalog, canBuy, selectedShopModal, setSelectedShopModal, shopModalTab, setShopModalTab, openProductDetail, addToCart } = useApp();
  if (!selectedShopModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end sm:items-center sm:justify-center sm:p-4">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[85dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 bg-[#0F2942] text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={selectedShopModal.image}
              alt={selectedShopModal.name}
              className="w-12 h-12 rounded-2xl object-cover border-2 border-white/25 shrink-0"
            />
            <div>
              <h3 className="text-sm font-extrabold flex items-center gap-1.5">
                {selectedShopModal.name}
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </h3>
              <p className="text-xs text-amber-300 font-bold mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0" /> {selectedShopModal.market} • {selectedShopModal.zoneLock}
              </p>
              <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-1">
                <Clock className="w-3 h-3 shrink-0" /> {selectedShopModal.openHours}
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedShopModal(null)}
            className="p-1.5 rounded-full bg-white/15 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex border-b border-slate-200 text-xs font-bold">
          {[
            { id: 'products' as const, label: 'สินค้าในร้าน' },
            { id: 'blogs' as const, label: 'บทความ (Blog)' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setShopModalTab(t.id)}
              className={`flex-1 py-2.5 border-b-2 ${
                shopModalTab === t.id
                  ? 'border-brand text-brand'
                  : 'border-transparent text-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-4 overflow-y-auto space-y-2.5">
          {shopModalTab === 'products' &&
            catalog.filter(p => p.shopId === selectedShopModal.id).map(item => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedShopModal(null);
                  openProductDetail(item);
                }}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:border-brand"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{item.title}</h4>
                    <span className="text-xs font-black text-brand">฿{item.price}</span>
                  </div>
                </div>
                {canBuy && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(item, 'pickup');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-brand text-white text-xs font-bold shrink-0"
                  >
                    + จองรับหน้าร้าน
                  </button>
                )}
              </div>
            ))}

          {shopModalTab === 'blogs' &&
            selectedShopModal.blogs.map(b => (
              <div key={b.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-cyan-700 inline-flex items-center gap-1">
                  <FileText className="w-3 h-3" /> บทความจากฟาร์ม • อ่าน {b.readTime}
                </span>
                <h4 className="text-xs font-extrabold text-slate-900 mt-1">{b.title}</h4>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
