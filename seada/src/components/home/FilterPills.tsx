'use client';

import { Fish, Settings } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function FilterPills() {
  const { categories, selectedSpecies, setSelectedSpecies, selectedEquipCat, setSelectedEquipCat } = useApp();

  return (
    <div className="bg-white mx-3 p-4 rounded-3xl shadow-xs space-y-3">
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
            <Fish className="w-3.5 h-3.5 text-brand" /> เลือกอาหาร & ปลาตามสายพันธุ์
          </span>
          {(selectedSpecies !== 'ทั้งหมด' || selectedEquipCat !== 'ทั้งหมด') && (
            <button
              onClick={() => {
                setSelectedSpecies('ทั้งหมด');
                setSelectedEquipCat('ทั้งหมด');
              }}
              className="text-xs text-brand font-bold"
            >
              ล้างตัวกรอง
            </button>
          )}
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {categories.species.map(sp => (
            <button
              key={sp}
              onClick={() => {
                setSelectedSpecies(sp);
                setSelectedEquipCat('ทั้งหมด');
              }}
              className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 border transition ${
                selectedSpecies === sp && selectedEquipCat === 'ทั้งหมด'
                  ? 'bg-brand text-white border-brand'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
              }`}
            >
              {sp}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100">
        <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 mb-1.5">
          <Settings className="w-3.5 h-3.5 text-teal-600" /> หมวดอุปกรณ์เลี้ยงปลา
        </span>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {categories.equip.map(eq => (
            <button
              key={eq}
              onClick={() => {
                setSelectedEquipCat(eq);
                setSelectedSpecies('ทั้งหมด');
              }}
              className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 border transition ${
                selectedEquipCat === eq && eq !== 'ทั้งหมด'
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300'
              }`}
            >
              {eq}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
