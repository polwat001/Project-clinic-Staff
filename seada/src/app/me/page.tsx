'use client';

import ProfileHeader from '@/components/me/ProfileHeader';
import BuyerPanel from '@/components/me/BuyerPanel';
import ShopProfile from '@/components/seller/ShopProfile';
import MemberList from '@/components/admin/MemberList';
import { useApp } from '@/context/AppContext';

const PANELS = { buyer: BuyerPanel, seller: ShopProfile, admin: MemberList };

export default function MePage() {
  const { user } = useApp();
  if (!user) return null;
  const Panel = PANELS[user.role];

  return (
    <div className="space-y-3">
      {user.role !== 'seller' && <ProfileHeader />}
      <Panel />
    </div>
  );
}
