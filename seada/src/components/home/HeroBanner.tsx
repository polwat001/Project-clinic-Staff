'use client';

import { Flame } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function HeroBanner() {
  const { setActiveTab } = useApp();

  return (
    <div className="bg-gradient-to-br from-[#0F2942] via-[#0B3B59] to-[#0D9488] text-white p-5 sm:p-8 mx-3 mt-3 rounded-3xl relative overflow-hidden">
      <div className="relative z-10 max-w-[78%]">
        <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-xs font-extrabold px-2 py-0.5 rounded-full mb-1.5">
          <Flame className="w-3 h-3" /> ตลาดประมูลปลาสวยงามอันดับ 1
        </span>
        <h1 className="text-xl sm:text-3xl font-extrabold leading-snug">
          เคาะประมูลปลาคัดเกรดจากฟาร์มตัวจริง & นัดรับในตลาดได้!
        </h1>
        <p className="text-xs text-cyan-100 mt-1">
          มีคลิปว่ายจริงทุกตัว • รับประกันปลาเป็น DOA 100% • ส่งด่วนอัดออกซิเจน
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            onClick={() => setActiveTab('auction')}
            className="px-4 py-2.5 rounded-full bg-white text-brand hover:bg-sky-50 text-sm font-bold shadow"
          >
            เข้าห้องประมูลสด
          </button>
          <button
            onClick={() => setActiveTab('market')}
            className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold backdrop-blur-sm"
          >
            ดูแผนที่ร้านในตลาด
          </button>
        </div>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-44 sm:w-64 opacity-60 pointer-events-none select-none [mask-image:linear-gradient(to_right,transparent,black_70%)]">
        <img
          src="/images/betta-halfmoon.jpg"
          alt="ปลากัดสวยงาม"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
