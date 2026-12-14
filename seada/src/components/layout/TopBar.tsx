'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, MessageCircle, ShoppingCart, X, Fish } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ROLE_NAV } from '@/lib/roleAccess';

export default function TopBar({ className = '' }: { className?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    user,
    canBuy,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    unreadChats,
    totalCartCount,
  } = useApp();

  const nav = user ? ROLE_NAV[user.role] : [];

  return (
    <header
      className={`sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200/70 text-slate-800 px-3 sm:px-4 py-2.5 shrink-0 z-30 ${className}`}
    >
      {/* md: เมนูอยู่แถวสอง / lg ขึ้นไป: รวมเป็นแถวเดียว */}
      <div className="max-w-6xl mx-auto flex flex-wrap lg:flex-nowrap items-center gap-2 sm:gap-3">
        <Link href="/" aria-label="ปลาสวยมาร์เก็ต หน้าแรก" className="flex items-center gap-2 shrink-0">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-brand-bright text-white flex items-center justify-center">
            <Fish className="w-5 h-5" />
          </span>
          <span className="hidden md:block font-black text-base tracking-tight text-slate-900">ปลาสวยมาร์เก็ต</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 order-last w-full lg:order-none lg:w-auto">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold whitespace-nowrap transition ${
                pathname === href ? 'bg-sky-100 text-brand' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {canBuy && (
          <div className="flex-1 min-w-0 h-10 bg-slate-100 rounded-full flex items-center px-3.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-bright transition">
            <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                if (pathname !== '/') router.push('/'); // ผลค้นหาแสดงที่หน้าแรก
              }}
              aria-label="ค้นหาสินค้า"
              placeholder="ค้นหาปลา อาหาร อุปกรณ์"
              className="w-full min-w-0 text-sm focus:outline-none bg-transparent placeholder:text-slate-400"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} aria-label="ล้างคำค้น" className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {canBuy && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 shrink-0 rounded-full flex items-center justify-center hover:bg-slate-100 transition"
            aria-label="ตะกร้าสินค้า"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalCartCount > 0 && (
              <span className="absolute top-0 right-0 min-w-4 h-4 px-1 bg-rose-600 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            )}
          </button>
        )}

        <button
          onClick={() => router.push('/chat')}
          className="relative w-10 h-10 shrink-0 rounded-full flex items-center justify-center hover:bg-slate-100 transition"
          aria-label="แชท"
        >
          <MessageCircle className="w-5 h-5" />
          {unreadChats > 0 && (
            <span className="absolute top-0 right-0 min-w-4 h-4 px-1 bg-rose-600 text-white text-[10px] font-black rounded-full flex items-center justify-center">
              {unreadChats}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
