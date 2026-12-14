'use client';

import { Clock, X, Video, Store, MapPin, Crown } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatTime } from '@/lib/formatTime';

export default function AuctionRoomSheet() {
  const { canBuy, setActiveAuctionModalId, selectedAngleId, setSelectedAngleId, customBidInput, setCustomBidInput, triggerToast, placeBid, activeModalAuction } = useApp();
  if (!activeModalAuction) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end sm:items-center sm:justify-center sm:p-4">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90dvh] flex flex-col overflow-hidden animate-slide-up shadow-2xl">
        <div className="p-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-rose-600 text-white text-xs font-black px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" /> เหลือ {formatTime(activeModalAuction.timeLeft)}
            </span>
            <span className="text-xs font-bold text-slate-700">ห้องประมูลสด</span>
          </div>
          <button
            onClick={() => setActiveAuctionModalId(null)}
            className="p-1.5 rounded-full bg-slate-100 text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className={`h-52 sm:h-60 rounded-2xl bg-gradient-to-br ${activeModalAuction.bgGradient} text-white relative overflow-hidden flex flex-col justify-end`}>
            <img
              src={activeModalAuction.image}
              alt={activeModalAuction.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <p className="text-xs text-white text-center font-medium">
                {(activeModalAuction.angles.find(a => a.id === selectedAngleId) || activeModalAuction.angles[0]).desc}
              </p>
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto">
            {activeModalAuction.angles.map(ang => (
              <button
                key={ang.id}
                onClick={() => setSelectedAngleId(ang.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1.5 ${
                  selectedAngleId === ang.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Video className="w-3.5 h-3.5" /> {ang.name}
              </button>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-slate-900">{activeModalAuction.title}</h3>
            <p className="text-xs text-emerald-700 font-bold mt-1 flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Store className="w-3.5 h-3.5" /> {activeModalAuction.shopName}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand" /> {activeModalAuction.marketLoc}
              </span>
            </p>
          </div>

          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3 flex items-center justify-between">
            <div>
              <span className="text-xs text-sky-800 font-bold block">ราคาประมูลสูงสุดปัจจุบัน</span>
              <span className="text-2xl font-black text-brand">
                ฿{activeModalAuction.currentBid.toLocaleString()}
              </span>
            </div>
            <div className="text-right text-xs text-slate-600">
              <span className="block">บิดขั้นต่ำ +฿{activeModalAuction.minStep}</span>
              <span className="text-amber-700 font-bold">ต่อเวลา +2 นาทีถ้าบิดช่วงท้าย</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-extrabold text-slate-800 mb-1.5">
              ประวัติการเสนอราคาล่าสุด ({activeModalAuction.bids.length})
            </h4>
            <div className="space-y-1.5 max-h-28 overflow-y-auto">
              {activeModalAuction.bids.map((b, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between text-xs px-3 py-1.5 rounded-lg ${
                    i === 0 ? 'bg-emerald-50 border border-emerald-200 font-bold text-emerald-900' : 'bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {i === 0 ? <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> : '•'} {b.user}
                  </span>
                  <span>฿{b.amount.toLocaleString()} <span className="text-xs text-slate-400">({b.time})</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {canBuy && (
          <div className="p-3 bg-white border-t border-slate-200 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => placeBid(activeModalAuction.id, activeModalAuction.minStep)}
                className="py-2.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold"
              >
                บิดขั้นต่ำ +฿{activeModalAuction.minStep}
              </button>
              <button
                onClick={() => placeBid(activeModalAuction.id, activeModalAuction.minStep * 2)}
                className="py-2.5 rounded-xl bg-brand text-white text-xs font-extrabold shadow"
              >
                บิดด่วน +฿{activeModalAuction.minStep * 2}
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={customBidInput}
                onChange={e => setCustomBidInput(e.target.value)}
                placeholder={`ใส่ยอดบวกเพิ่มเอง (ขั้นต่ำ ${activeModalAuction.minStep})`}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <button
                onClick={() => {
                  const val = parseInt(customBidInput, 10);
                  if (!isNaN(val) && val >= activeModalAuction.minStep) {
                    placeBid(activeModalAuction.id, val);
                  } else {
                    triggerToast(`กรุณาระบุยอดบวกเพิ่มอย่างน้อย ฿${activeModalAuction.minStep}`);
                  }
                }}
                className="px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold"
              >
                ส่งราคา
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
