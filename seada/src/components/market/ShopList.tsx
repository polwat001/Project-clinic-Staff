'use client';

import { Store, ShieldCheck, Navigation, MapPin, Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ShopList() {
  const { publicShops: shopList, marketFilter, setSelectedShopModal, setShopModalTab, triggerToast } = useApp();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {shopList.filter(
        s => marketFilter === 'ทั้งหมด' || s.market.includes(marketFilter)
      ).map(shop => (
        <div
          key={shop.id}
          className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200 shrink-0">
                <img
                  src={shop.image}
                  alt={shop.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">{shop.name}</h3>
                  {shop.verified && (
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                </div>
                <p className="text-xs font-bold text-brand mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" /> {shop.market} • {shop.zoneLock}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3 shrink-0" /> {shop.openHours}
                </p>
              </div>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-1 rounded-lg shrink-0">
              {shop.distance}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => {
                setSelectedShopModal(shop);
                setShopModalTab('products');
              }}
              className="py-2 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1"
            >
              <Store className="w-3.5 h-3.5" /> เข้าหน้าร้าน (สินค้า/คลิป/Blog)
            </button>
            <button
              onClick={() =>
                triggerToast(`เปิดเส้นทางนำทางไปยัง ${shop.market} (${shop.zoneLock})`)
              }
              className="py-2 px-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-1"
            >
              <Navigation className="w-3.5 h-3.5" /> นำทาง / นัดรับหน้าร้าน
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
