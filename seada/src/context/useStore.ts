'use client';

import { usePersistentState } from '@/lib/usePersistentState';
import { seedAuctions, seedCategories, seedChats, seedZones, seedOrders, seedProducts, seedShops } from '@/data/seed';

export const STORE_KEYS = ['products', 'shops', 'orders', 'auctions', 'chats', 'zones', 'categories', 'banned'].map(k => `seada-store-${k}`);

// ข้อมูลจำลองทั้งหมดที่ผู้ซื้อและผู้ขายใช้ร่วมกัน
export function useStore() {
  const [products, setProducts] = usePersistentState(STORE_KEYS[0], seedProducts);
  const [shops, setShops] = usePersistentState(STORE_KEYS[1], seedShops);
  const [orders, setOrders] = usePersistentState(STORE_KEYS[2], seedOrders);
  const [storedAuctions, setAuctions] = usePersistentState(STORE_KEYS[3], seedAuctions);
  const [chats, setChats] = usePersistentState(STORE_KEYS[4], seedChats);
  const [zones, setZones] = usePersistentState(STORE_KEYS[5], seedZones);
  const [categories, setCategories] = usePersistentState(STORE_KEYS[6], seedCategories);
  const [banned, setBanned] = usePersistentState(STORE_KEYS[7], (): string[] => []);
  const resetDemoData = () => {
    STORE_KEYS.forEach(k => localStorage.removeItem(k));
    location.reload();
  };
  return { products, setProducts, shops, setShops, orders, setOrders, storedAuctions, setAuctions, chats, setChats, zones, setZones, categories, setCategories, banned, setBanned, resetDemoData };
}
