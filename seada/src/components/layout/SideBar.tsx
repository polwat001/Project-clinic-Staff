'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fish, Menu, X, LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ROLE_NAV } from '@/lib/roleAccess';

// เมนูของร้านค้าและแอดมิน: จอกว้างอยู่ด้านซ้าย จอมือถือกดปุ่มเพื่อเปิด
export default function SideBar() {
  const { user, logout, unreadChats } = useApp();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  if (!user) return null;

  const title = user.role === 'seller' ? 'ศูนย์ร้านค้า' : 'ระบบผู้ดูแลตลาด';
  const item = 'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition';

  return (
    <>
      <header className="md:hidden sticky top-0 z-30 h-14 px-3 flex items-center gap-2 bg-white/90 backdrop-blur-md border-b border-slate-200/70">
        <button
          onClick={() => setOpen(true)}
          aria-label="เปิดเมนู"
          aria-expanded={open}
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-sm font-extrabold text-slate-900">{title}</span>
      </header>

      {open && <div onClick={() => setOpen(false)} className="md:hidden fixed inset-0 z-40 bg-black/50" />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200/70 flex flex-col p-3 transition-transform md:translate-x-0 md:visible ${
          open ? 'translate-x-0' : '-translate-x-full invisible'
        }`}
      >
        <div className="flex items-center gap-2 px-1 pb-3 border-b border-slate-100">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-brand-bright text-white flex items-center justify-center shrink-0">
            <Fish className="w-5 h-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-black text-slate-900">ปลาสวยมาร์เก็ต</span>
            <span className="block text-xs text-slate-500">{title}</span>
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="ปิดเมนู"
            className="md:hidden ml-auto w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 space-y-1">
          {ROLE_NAV[user.role].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? 'page' : undefined}
              className={`${item} ${pathname === href ? 'bg-sky-100 text-brand' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <Icon className="w-5 h-5" />
              {label}
              {href === '/chat' && unreadChats > 0 && (
                <span className="ml-auto min-w-5 h-5 px-1 rounded-full bg-rose-600 text-white text-[11px] flex items-center justify-center">{unreadChats}</span>
              )}
            </Link>
          ))}
        </nav>

        <div className="pt-3 border-t border-slate-100">
          <p className="px-3 text-xs font-bold text-slate-900 truncate">{user.name}</p>
          <button onClick={logout} className={`${item} w-full mt-1 text-rose-600 hover:bg-rose-50`}>
            <LogOut className="w-5 h-5" />
            ออกจากระบบ
          </button>
        </div>
      </aside>
    </>
  );
}
