'use client';

import { useApp } from '@/context/AppContext';
import { BTN, BTN_GHOST, CARD } from '@/lib/ui';
import type { Shop } from '@/types';

const LABEL = { approved: 'เปิดใช้งาน', pending: 'รออนุมัติ', suspended: 'ระงับ' };

export default function ShopApproval() {
  const { shops, setShops, products, setSelectedShopModal, setShopModalTab, triggerToast } = useApp();
  const sorted = [...shops].sort((a, b) => Number(b.status === 'pending') - Number(a.status === 'pending'));

  const setStatus = (shop: Shop, status: NonNullable<Shop['status']>) => {
    setShops(prev => prev.map(s => (s.id === shop.id ? { ...s, status } : s)));
    triggerToast(`${shop.name}: ${LABEL[status]}`);
  };

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-black text-slate-900">อนุมัติร้านค้า</h1>
      {sorted.map(shop => {
        const status = shop.status ?? 'approved';
        return (
          <div key={shop.id} data-shop={shop.id} className={`${CARD} flex flex-wrap items-center gap-3`}>
            <img src={shop.image} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-40">
              <p className="text-sm font-bold">{shop.name}</p>
              <p className="text-xs text-slate-500">{shop.market} • {products.filter(p => p.shopId === shop.id).length} สินค้า</p>
              <p className={`text-xs font-bold ${status === 'approved' ? 'text-emerald-700' : status === 'pending' ? 'text-amber-700' : 'text-rose-600'}`}>{LABEL[status]}</p>
            </div>
            <button onClick={() => { setSelectedShopModal(shop); setShopModalTab('products'); }} className={BTN_GHOST}>ดูร้าน</button>
            {status !== 'approved' && <button onClick={() => setStatus(shop, 'approved')} className={BTN}>{status === 'pending' ? 'อนุมัติ' : 'เปิดใช้งาน'}</button>}
            {status !== 'suspended' && <button onClick={() => setStatus(shop, 'suspended')} className={`${BTN_GHOST} text-rose-600`}>{status === 'pending' ? 'ไม่อนุมัติ' : 'ระงับ'}</button>}
          </div>
        );
      })}
    </div>
  );
}
