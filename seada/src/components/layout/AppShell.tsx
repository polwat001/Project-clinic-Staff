'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { canVisit } from '@/lib/roleAccess';
import { useApp } from '@/context/AppContext';
import AuthScreen from '@/components/auth/AuthScreen';
import Toast from './Toast';
import TopBar from './TopBar';
import BottomNav from './BottomNav';
import SideBar from './SideBar';
import ProductDetail from '@/components/product/ProductDetail';
import AuctionRoomSheet from '@/components/auction/AuctionRoomSheet';
import ShopSheet from '@/components/shop/ShopSheet';
import CartSheet from '@/components/cart/CartSheet';

export default function AppShell({ children }: { children: ReactNode }) {
  const { activeTab, user, authReady } = useApp();
  const isClips = activeTab === 'tiktok';
  const pathname = usePathname();
  const router = useRouter();
  const blocked = !!user && !canVisit(user.role, pathname);
  useEffect(() => {
    if (blocked) router.replace('/');
  }, [blocked, router]);

  if (!authReady) return null;
  if (!user) return <AuthScreen />;

  const sidebar = user.role !== 'buyer';
  const mainClass = isClips
    ? sidebar
      ? 'w-full md:max-w-md md:mx-auto md:py-4 h-[calc(100dvh-3.5rem)] md:h-dvh'
      : 'w-full md:max-w-md md:mx-auto md:py-4 h-[calc(100dvh-3.75rem)] md:h-[calc(100dvh-7rem)] lg:h-[calc(100dvh-4rem)]'
    : `flex-1 w-full max-w-6xl mx-auto ${sidebar ? 'pb-8' : 'pb-24 md:pb-8'}`;

  return (
    <div className={`min-h-dvh bg-surface text-slate-900 flex flex-col ${sidebar ? 'md:pl-64' : ''}`}>
      <Toast />

      {sidebar ? (
        <>
          <SideBar />
          <main className={mainClass}>{blocked ? null : children}</main>
        </>
      ) : (
        <>
          {/* บนมือถือซ่อน TopBar เฉพาะหน้าคลิปเต็มจอ ส่วนเดสก์ท็อปแสดงเมนูนำทางด้านบนตลอด */}
          <TopBar className={isClips ? 'hidden md:block' : ''} />
          <main className={mainClass}>{blocked ? null : children}</main>
          <BottomNav />
        </>
      )}

      <ProductDetail />
      <AuctionRoomSheet />
      <ShopSheet />
      <CartSheet />
    </div>
  );
}
