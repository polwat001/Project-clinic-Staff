'use client';

import { Flame, Clock, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatTime } from '@/lib/formatTime';

export default function FlashAuction() {
  const { setActiveTab, publicAuctions: auctions, setActiveAuctionModalId, setSelectedAngleId, placeBid } = useApp();

  return (
    <div className="bg-white mx-3 p-4 rounded-3xl shadow-xs">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-black text-brand flex items-center gap-1">
            <Flame className="w-4 h-4 fill-brand" /> ประมูลด่วนใกล้ปิด
          </span>
          <span className="bg-slate-900 text-white text-xs font-mono font-bold px-1.5 py-0.5 rounded">
            LIVE
          </span>
        </div>
        <button
          onClick={() => setActiveTab('auction')}
          className="text-xs text-brand font-bold flex items-center"
        >
          ดูทั้งหมด <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Horizontal Scroll Auction Cards */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {auctions.filter(a => !a.closed).map(auc => (
          <div
            key={auc.id}
            onClick={() => {
              setActiveAuctionModalId(auc.id);
              setSelectedAngleId(auc.angles[0].id);
            }}
            className="w-48 shrink-0 rounded-2xl border border-slate-200 bg-white overflow-hidden cursor-pointer hover:border-brand transition"
          >
            <div className={`h-32 bg-gradient-to-br ${auc.bgGradient} relative overflow-hidden`}>
              <img
                src={auc.image}
                alt={auc.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow">
                <Clock className="w-2.5 h-2.5" /> {formatTime(auc.timeLeft)}
              </span>
              <span className="absolute bottom-1.5 right-1.5 bg-black/60 text-white text-[11px] px-1.5 py-0.5 rounded">
                ▶ คลิปจริง
              </span>
            </div>
            <div className="p-2.5">
              <h3 className="text-xs font-bold text-slate-800 line-clamp-1">{auc.title}</h3>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-sm font-black text-brand">
                  ฿{auc.currentBid.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-500">{auc.bidCount} บิด</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  placeBid(auc.id, auc.minStep);
                }}
                className="w-full mt-2 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold shadow-xs active:scale-95 transition"
              >
                บิดเลย +฿{auc.minStep}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
