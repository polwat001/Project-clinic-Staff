import { INITIAL_AUCTIONS } from '@/data/auctions';
import { MARKET_SHOPS } from '@/data/marketShops';
import { PRODUCTS } from '@/data/products';
import { FISH_SPECIES, EQUIP_SUBCATS } from '@/data/categories';
import { ZONES, zoneFor } from '@/lib/zones';
import type { Auction, ChatThread, Order, OrderStatus, Product, Shop } from '@/types';

export const SELLER_SHOP_ID = 'shop-1'; // บัญชีร้านค้าทดสอบใช้ร้านนี้
const DAY = 86_400_000;

// ร้านสมัครใหม่สำหรับทดลองอนุมัติ
const NEW_SHOP = { id: 'shop-5', name: 'บ้านกัดป่า (ร้านใหม่)' };

export const seedProducts = (): Product[] => {
  const list = PRODUCTS.map((p, i) => ({ ...p, active: true, stock: 8 + ((i * 7) % 30) }));
  return [...list, { ...list[0], id: 'prod-new-shop', title: 'ปลากัดป่ามหาชัย เพาะเอง', type: 'fish', price: 120, originalPrice: 120, isLiveFish: true, variants: undefined, gallery: undefined, shopId: NEW_SHOP.id, shopName: NEW_SHOP.name, marketLoc: 'รอแอดมินจัดโซน', badge: 'สินค้าใหม่' }];
};

export const seedZones = () => ZONES.map((z, i) => ({ id: `zone-${i + 1}`, market: z.market, lat: z.lat, lng: z.lng, radiusKm: z.radiusKm, map: z.map }));
export const seedCategories = () => ({ species: FISH_SPECIES, equip: EQUIP_SUBCATS });

export const seedShops = (): Shop[] => {
  const shops: Shop[] = MARKET_SHOPS.map(s => {
    const zone = ZONES.find(z => s.market.includes(z.key));
    return { ...s, market: zone?.market ?? s.market, lat: zone?.lat, lng: zone && zoneFor(zone.lat, zone.lng, ZONES) ? zone.lng : undefined, phone: '', description: '' };
  });
  return [...shops, { ...shops[0], ...NEW_SHOP, market: 'รอแอดมินจัดโซน', zoneLock: '-', lat: 13.9, lng: 100.6, status: 'pending', blogs: [], mapCoords: { top: '75%', left: '50%' } }];
};

export const seedAuctions = (): Auction[] =>
  INITIAL_AUCTIONS.map(a => ({ ...a, endsAt: Date.now() + a.timeLeft * 1000, startPrice: a.currentBid }));

// ยอดขายย้อนหลังประมาณ 6 เดือน สร้างแบบคงที่เพื่อให้กราฟมีข้อมูล
export const seedOrders = (): Order[] => {
  const own = PRODUCTS.filter(p => p.shopId === SELLER_SHOP_ID);
  const buyers = ['คุณธนกฤต', 'คุณมานี', 'คุณศิริชัย', 'คุณพลอย'];
  return Array.from({ length: 60 }, (_, i) => {
    const product = own[i % own.length];
    const qty = 1 + ((i * 5) % 4);
    const ageDays = i * 3;
    const status: OrderStatus = i === 0 ? 'paid' : i === 1 ? 'packing' : i === 2 ? 'shipped' : 'done';
    return {
      id: `SD-${1060 - i}`,
      shopId: SELLER_SHOP_ID,
      buyerName: buyers[i % buyers.length],
      buyerKey: 'demo-buyer',
      items: [{ productId: product.id, title: product.title, price: product.price, qty, variant: product.variants?.[0] ?? 'มาตรฐาน', image: product.image }],
      shipping: i % 3 === 0 ? 0 : 60,
      pickup: i % 3 === 0,
      status,
      source: i % 7 === 6 ? 'auction' : 'shop',
      createdAt: Date.now() - ageDays * DAY - 3_600_000,
      tracking: '',
    };
  });
};

export const seedChats = (): ChatThread[] => [
  {
    id: `${SELLER_SHOP_ID}:demo-buyer`,
    shopId: SELLER_SHOP_ID,
    buyerKey: 'demo-buyer',
    buyerName: 'คุณธนกฤต',
    unreadSeller: 1,
    unreadBuyer: 0,
    messages: [{ from: 'buyer', text: 'อาหารสูตรเร่งสียังมีของไหมครับ', at: Date.now() - 1_800_000 }],
  },
];
