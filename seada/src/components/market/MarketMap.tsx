'use client';

import { MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function MarketMap() {
  const { publicShops: shopList, marketFilter, setMarketFilter, setSelectedShopModal, setShopModalTab } = useApp();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="p-3 bg-[#0F2942] text-white flex items-center justify-between">
        <div>
          <h2 className="text-xs sm:text-sm font-extrabold flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400" /> แผนผังตำแหน่งร้านค้าในตลาดปลาสวยงาม
          </h2>
          <p className="text-xs text-cyan-200">
            กดที่หมุดร้านค้าเพื่อดูโซน/ล็อก เวลาเปิด-ปิด และนัดรับหน้าร้านฟรี ฿0
          </p>
        </div>
      </div>

      <div className="relative h-48 bg-gradient-to-br from-cyan-50 via-teal-50 to-amber-50 p-3 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-3 border-2 border-dashed border-slate-300 rounded-xl grid grid-cols-2 grid-rows-2 p-2 text-xs font-bold text-slate-400">
          <div className="border-r border-b border-slate-200 p-1">โซน A-B (อุปกรณ์ & ปลาคาร์ฟ)</div>
          <div className="border-b border-slate-200 p-1 text-right">โซนสัตว์เลี้ยงธนบุรี</div>
          <div className="border-r border-slate-200 p-1 flex items-end">โซนบ้านโป่ง</div>
          <div className="p-1 flex items-end justify-end">โซน D จตุจักร (ปลากัด/ปลาสวย)</div>
        </div>

        {shopList.map(shop => (
          <button
            key={shop.id}
            onClick={() => {
              setSelectedShopModal(shop);
              setShopModalTab('products');
            }}
            style={{ top: shop.mapCoords.top, left: shop.mapCoords.left }}
            className="absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center z-10"
          >
            <span className="bg-white text-slate-900 text-[11px] font-extrabold pl-1 pr-2 py-0.5 rounded-full shadow border border-brand whitespace-nowrap group-hover:bg-brand group-hover:text-white transition flex items-center gap-1">
              <img src={shop.image} alt={shop.name} className="w-4 h-4 rounded-full object-cover" />
              {shop.name.split(' ')[0]}
            </span>
            <div className="w-3 h-3 bg-brand rounded-full border-2 border-white shadow mt-0.5" />
          </button>
        ))}
      </div>

      <div className="p-2.5 flex gap-1.5 overflow-x-auto bg-slate-50">
        {['ทั้งหมด', 'จตุจักร', 'บ้านโป่ง', 'ธนบุรี'].map(m => (
          <button
            key={m}
            onClick={() => setMarketFilter(m)}
            className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
              marketFilter === m
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {m === 'ทั้งหมด' ? 'ทุกตลาด' : `ตลาด${m}`}
          </button>
        ))}
      </div>
    </div>
  );
}
