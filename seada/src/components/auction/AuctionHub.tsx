'use client';

import { Play, Gavel, Clock, Flame } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatTime } from '@/lib/formatTime';

export default function AuctionHub() {
  const { canBuy, auctionFilter, setAuctionFilter, publicAuctions: auctions, setActiveAuctionModalId, setSelectedAngleId, depositBalance, placeBid } = useApp();

  return (
    <div className="p-3 space-y-3">
      <div className="bg-gradient-to-r from-slate-900 to-[#0F2942] text-white rounded-2xl p-3.5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-extrabold flex items-center gap-1.5">
              <Gavel className="w-4 h-4 text-sky-300" /> ลานประมูลปลาสวยงามออนไลน์
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              กติกาโปร่งใส: บิดช่วง 3 นาทีสุดท้าย ต่อเวลา +2 นาทีอัตโนมัติ
            </p>
          </div>
          {canBuy && (
            <div className="text-right bg-white/10 px-2.5 py-1.5 rounded-xl border border-white/15">
              <span className="text-[11px] text-cyan-200 block">เงินมัดจำประมูล</span>
              <span className="text-xs font-black text-amber-300">฿{depositBalance.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto">
        {[
          { id: 'all', label: `ทั้งหมด (${auctions.filter(a => !a.closed).length})` },
          { id: 'ending_soon', label: 'ใกล้ปิดใน 15 นาที', hot: true },
          { id: 'live', label: 'กำลังประมูลสด' },
          { id: 'upcoming', label: 'กำลังจะเริ่ม' }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setAuctionFilter(t.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition flex items-center gap-1 ${
              auctionFilter === t.id
                ? 'bg-brand text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {t.hot && <Flame className="w-3.5 h-3.5 fill-current" />}
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {auctions
          .filter(a => !a.closed && (auctionFilter === 'all' || a.status === auctionFilter))
          .map(auc => (
            <div
              key={auc.id}
              onClick={() => {
                setActiveAuctionModalId(auc.id);
                setSelectedAngleId(auc.angles[0].id);
              }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-brand transition cursor-pointer"
            >
              <div className="flex">
                <div className={`w-32 sm:w-40 bg-gradient-to-br ${auc.bgGradient} relative overflow-hidden shrink-0`}>
                  <img
                    src={auc.image}
                    alt={auc.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/65 text-white text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-white" /> {auc.angles.length} มุมกล้อง
                  </span>
                </div>

                <div className="p-3 flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded truncate">
                        ✓ {auc.shopName}
                      </span>
                      <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" /> {formatTime(auc.timeLeft)}
                      </span>
                    </div>

                    <h3 className="text-xs font-extrabold text-slate-900 line-clamp-2 leading-snug">
                      {auc.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5 mt-1.5 text-xs text-slate-500">
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">พันธุ์: {auc.species}</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">ขนาด: {auc.size}</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">เพศ: {auc.gender}</span>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] text-slate-400 block">
                        ราคาปัจจุบัน ({auc.bidCount} ครั้ง)
                      </span>
                      <span className="text-base font-black text-brand">
                        ฿{auc.currentBid.toLocaleString()}
                      </span>
                    </div>

                    {canBuy && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          placeBid(auc.id, auc.minStep);
                        }}
                        className="px-3 py-2 rounded-xl bg-brand hover:bg-brand-dark text-white text-xs font-extrabold shadow-xs active:scale-95 transition"
                      >
                        เคาะ +฿{auc.minStep}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
