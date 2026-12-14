'use client';

import { useRouter } from 'next/navigation';
import { Gavel, Pill, Fish, Utensils, Settings, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/categories';
import type { CategoryIcon } from '@/types';

const ICON_MAP: Record<CategoryIcon, typeof Gavel> = {
  gavel: Gavel,
  fish: Fish,
  utensils: Utensils,
  settings: Settings,
  'map-pin': MapPin,
  pill: Pill,
};

export default function CategoryShortcuts() {
  const router = useRouter();
  const { setActiveTab, setSelectedSpecies, setSelectedEquipCat, triggerToast } = useApp();

  return (
    <div className="bg-white mx-3 p-4 rounded-3xl shadow-xs">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-y-4 gap-x-2 text-center">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => {
              if (cat.id === 'auction') setActiveTab('auction');
              else if (cat.id === 'market') setActiveTab('market');
              else if (cat.id === 'food') router.push('/food');
              else if (cat.id === 'meds') router.push('/meds'); else if (cat.id === 'equip') {
                setSelectedSpecies('ทั้งหมด');
                setSelectedEquipCat('กรองน้ำ');
                triggerToast('กรองหมวด: อุปกรณ์เลี้ยงปลา');
              } else {
                setSelectedSpecies('ปลาหางนกยูง');
                setSelectedEquipCat('ทั้งหมด');
              }
            }}
            className="flex flex-col items-center group"
          >
            <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} text-white flex items-center justify-center shadow-sm group-active:scale-95 transition`}>
              {(() => {
                const IconComp = ICON_MAP[cat.icon];
                return <IconComp className="w-6 h-6" />;
              })()}
              {cat.badge && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[11px] font-black px-1 rounded border border-white">
                  {cat.badge}
                </span>
              )}
            </div>
            <span className="text-xs font-bold text-slate-700 mt-2 leading-tight">
              {cat.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
