'use client';

import { Store, Fish, ShieldCheck, LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const ICONS = { buyer: Fish, seller: Store, admin: ShieldCheck };

export default function ProfileHeader() {
  const { user, logout } = useApp();
  if (!user) return null;
  const Icon = ICONS[user.role];

  return (
    <div className="bg-gradient-to-r from-brand to-brand-bright text-white p-5 mx-3 mt-3 rounded-3xl">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white text-brand flex items-center justify-center shadow shrink-0">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold">{user.name}</h2>
            <p className="text-xs text-sky-100">{user.status}</p>
          </div>
        </div>

        {user.role === 'buyer' && (
        <button
          onClick={logout}
          className="px-3 py-1.5 rounded-full bg-white text-brand text-xs font-extrabold shadow flex items-center gap-1 shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" />
          ออกจากระบบ
        </button>
        )}
      </div>
    </div>
  );
}
