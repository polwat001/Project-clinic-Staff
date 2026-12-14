'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { ROLE_NAV } from '@/lib/roleAccess';

export default function BottomNav() {
  const { user } = useApp();
  const pathname = usePathname();
  if (!user) return null;
  const items = ROLE_NAV[user.role];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/70 px-1 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] grid z-40 shadow-[0_-4px_15px_rgba(0,0,0,0.05)]"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        // ผู้ซื้อมีปุ่มประมูลเด่นตรงกลาง
        const raised = user.role === 'buyer' && href === '/auction';
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center ${raised ? '-mt-5' : ''} ${
              active ? 'text-brand' : 'text-slate-500'
            }`}
          >
            {raised ? (
              <span
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white ${
                  active ? 'bg-gradient-to-tr from-brand to-brand-bright text-white scale-105' : 'bg-slate-900 text-amber-400'
                }`}
              >
                <Icon className="w-6 h-6" />
              </span>
            ) : (
              <span className={`w-12 h-7 rounded-full flex items-center justify-center transition ${active ? 'bg-sky-100' : ''}`}>
                <Icon className="w-5 h-5" />
              </span>
            )}
            <span className="text-[11px] font-bold mt-0.5 whitespace-nowrap">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
