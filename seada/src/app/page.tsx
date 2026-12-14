'use client';

import Link from 'next/link';
import SalesDashboard from '@/components/seller/SalesDashboard';
import AdminPanel from '@/components/me/AdminPanel';
import { useApp } from '@/context/AppContext';
import HeroBanner from '@/components/home/HeroBanner';
import CategoryShortcuts from '@/components/home/CategoryShortcuts';
import FlashAuction from '@/components/home/FlashAuction';
import FilterPills from '@/components/home/FilterPills';
import ProductGrid from '@/components/home/ProductGrid';

export default function HomePage() {
  const { user } = useApp();
  if (user?.role === 'seller') return <SalesDashboard />;
  if (user?.role === 'admin') {
    return (
      <div className="pt-3">
        <AdminPanel />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <HeroBanner />
      <CategoryShortcuts />
      <FlashAuction />
      <FilterPills />
      <ProductGrid />
      <p className="text-center text-xs text-slate-500 py-2">
        <Link href="/credits" className="underline">เครดิตภาพ</Link>
      </p>
    </div>
  );
}
