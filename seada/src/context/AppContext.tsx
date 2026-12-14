'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/context/useStore';
import { zoneFor } from '@/lib/zones';
import { SELLER_SHOP_ID } from '@/data/seed';
import { PRODUCTS } from '@/data/products';
import { TAB_ROUTES } from '@/lib/routes';
import { DEMO_ACCOUNTS } from '@/data/roles';
import type { CartItem, DeliveryMode, Product, Role, User, Shop, ShopModalTab, Tab } from '@/types';

const SESSION_KEY = 'seada-session';
const USERS_KEY = 'seada-users';

function readStorage<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
  } catch {
    return fallback;
  }
}

function useAppState() {
  const store = useStore();
  const { products, orders, storedAuctions, setAuctions, setOrders, setProducts, setChats } = store;
  const router = useRouter();
  const pathname = usePathname();

  // Bottom navigation tabs map to routes
  const activeTab =
    (Object.keys(TAB_ROUTES) as Tab[]).find(tab => TAB_ROUTES[tab] === pathname) ?? 'home';
  const setActiveTab = (tab: Tab) => router.push(TAB_ROUTES[tab]);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState('ทั้งหมด');
  const [selectedEquipCat, setSelectedEquipCat] = useState('ทั้งหมด');
  const [auctionFilter, setAuctionFilter] = useState('all'); // 'all' | 'ending_soon' | 'live' | 'upcoming'
  const [marketFilter, setMarketFilter] = useState('ทั้งหมด');

  // เวลาเดินจาก endsAt เพื่อให้ทุกแท็บเห็นตรงกัน
  const [now, setNow] = useState(() => Date.now());
  const auctions = storedAuctions.map(a => ({ ...a, timeLeft: Math.max(0, Math.round(((a.endsAt ?? 0) - now) / 1000)) }));
  const [activeAuctionModalId, setActiveAuctionModalId] = useState<string | null>(null);
  const [selectedAngleId, setSelectedAngleId] = useState('side');
  const [customBidInput, setCustomBidInput] = useState('');

  // TikTok Feed State
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [likedVideos, setLikedVideos] = useState<Record<string, boolean>>({});

  // Cart & Modals State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], variant: PRODUCTS[0].variants![0], qty: 1, deliveryMode: 'delivery' },
    { product: PRODUCTS[1], variant: PRODUCTS[1].variants![0], qty: 1, deliveryMode: 'delivery' }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedShopModal, setSelectedShopModal] = useState<Shop | null>(null);
  const [shopModalTab, setShopModalTab] = useState<ShopModalTab>('products'); // 'products' | 'blogs'

  // Product Detail Page (PDP - Shopee Style) State
  const [activePdpProduct, setActivePdpProduct] = useState<Product | null>(null);
  const [pdpGalleryIdx, setPdpGalleryIdx] = useState(0);
  const [pdpSelectedVariant, setPdpSelectedVariant] = useState('');
  const [pdpQty, setPdpQty] = useState(1);
  const [pdpReviewFilter, setPdpReviewFilter] = useState('all'); // 'all' | '5' | 'photo'
  const [pdpLiked, setPdpLiked] = useState<Record<string, boolean>>({});

  // ผู้ใช้ที่ล็อกอิน (โหมดทดสอบ เก็บในเบราว์เซอร์ ยังไม่มีรหัสผ่านหรือเซิร์ฟเวอร์)
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  useEffect(() => {
    try {
      setUser(JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null'));
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
    setAuthReady(true);
  }, []);
  const startSession = (next: User) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
    setUser(next);
    router.push('/');
  };
  const login = (role: Role) => {
    const demo = DEMO_ACCOUNTS.find(a => a.role === role)!;
    startSession({ role, name: demo.name, status: demo.status });
  };
  const loginByEmail = (email: string) => {
    if (store.banned.includes(email.trim().toLowerCase())) {
      triggerToast('บัญชีนี้ถูกระงับ กรุณาติดต่อแอดมิน');
      return false;
    }
    const found = readStorage<User[]>(USERS_KEY, []).find(u => u.email === email.trim().toLowerCase());
    if (found) startSession(found);
    return !!found;
  };
  const register = (name: string, email: string, role: 'buyer' | 'seller') => {
    const users = readStorage<User[]>(USERS_KEY, []);
    const key = email.trim().toLowerCase();
    if (users.some(u => u.email === key)) return false;
    const next: User = { role, name: name.trim(), email: key, status: role === 'seller' ? 'ร้านค้าใหม่' : 'สมาชิกใหม่' };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, next]));
    startSession(next);
    return true;
  };
  const canBuy = user?.role === 'buyer';
  const buyerKey = user?.email ?? 'demo-buyer';
  const members = () => readStorage<User[]>(USERS_KEY, []);
  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  // Me / Seller Center
  const [depositBalance, setDepositBalance] = useState(2500);

  // Toast Notification
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // Open Shopee-style Product Detail Page
  const openProductDetail = (product: Product) => {
    setActivePdpProduct(product);
    setPdpGalleryIdx(0);
    setPdpSelectedVariant(product.variants?.[0] || 'มาตรฐาน');
    setPdpQty(1);
    setPdpReviewFilter('all');
  };

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const newOrderId = (list: { id: string }[]) => `SD-${1001 + Math.max(60, ...list.map(o => Number(o.id.slice(3)) - 1000))}`;

  // ปิดรอบประมูล: ถ้ามีผู้บิด ผู้ชนะจะได้คำสั่งซื้ออัตโนมัติ
  const closeAuction = (id: string) => {
    let won: (typeof storedAuctions)[number] | null = null;
    setAuctions(prev =>
      prev.map(a => {
        if (a.id !== id || a.closed) return a;
        won = a;
        return { ...a, closed: true, status: 'ended', endsAt: Math.min(a.endsAt ?? Date.now(), Date.now()) };
      })
    );
    const auction = won as (typeof storedAuctions)[number] | null;
    const top = auction?.bids[0];
    if (!auction || !top?.bidder) return;
    setOrders(prev => [
      {
        id: newOrderId(prev),
        shopId: auction.shopId,
        buyerName: top.user,
        buyerKey: top.bidder!,
        items: [{ productId: auction.id, title: auction.title, price: top.amount, qty: 1, variant: 'ประมูล', image: auction.image }],
        shipping: 60,
        pickup: false,
        status: 'pending',
        source: 'auction',
        createdAt: Date.now(),
        tracking: '',
      },
      ...prev,
    ]);
  };

  useEffect(() => {
    storedAuctions.filter(a => !a.closed && (a.endsAt ?? 0) <= now).forEach(a => closeAuction(a.id));
  }, [now, storedAuctions]);

  // วงเงินที่ถูกกัน: รายการที่กำลังนำอยู่ และรายการที่ชนะแล้วแต่ยังไม่ชำระ
  const heldFor = (exceptAuctionId?: string) =>
    storedAuctions
      .filter(a => !a.closed && a.id !== exceptAuctionId && a.bids[0]?.bidder === buyerKey)
      .reduce((sum, a) => sum + a.currentBid, 0) +
    orders
      .filter(o => o.buyerKey === buyerKey && o.source === 'auction' && o.status === 'pending')
      .reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.price * i.qty, 0), 0);

  // ร้านปิดรอบก่อนเวลาได้เฉพาะเมื่อยังไม่มีผู้เสนอราคา
  const closeAuctionEarly = (id: string) => {
    if (storedAuctions.find(a => a.id === id)?.bidCount) return triggerToast('มีผู้เสนอราคาแล้ว ปิดรอบก่อนเวลาไม่ได้');
    closeAuction(id);
  };

  // Bid Handler with Anti-Sniping (+2 mins if < 3 mins left)
  const placeBid = (auctionId: string, addAmount: number) => {
    const target = auctions.find(auc => auc.id === auctionId);
    if (!target || !canBuy || !user) return;
    if (!publicShops.some(s => s.id === target.shopId)) {
      triggerToast('ร้านนี้ถูกระงับการใช้งาน');
      return;
    }
    if (target.closed || target.timeLeft <= 0) {
      triggerToast('รอบประมูลนี้ปิดแล้ว');
      return;
    }
    if (!(addAmount >= target.minStep)) {
      triggerToast(`กรุณาระบุยอดบวกเพิ่มอย่างน้อย ฿${target.minStep}`);
      return;
    }
    const newPrice = target.currentBid + addAmount;
    const available = depositBalance * 10 - heldFor(auctionId);
    if (newPrice > available) {
      triggerToast(`วงเงินประมูลคงเหลือ ฿${Math.max(0, available).toLocaleString()} ไม่พอ กรุณาเติมมัดจำ`);
      return;
    }
    const isSnipe = target.timeLeft < 180;
    setAuctions(prev =>
      prev.map(auc =>
        auc.id !== auctionId
          ? auc
          : {
              ...auc,
              currentBid: newPrice,
              bidCount: auc.bidCount + 1,
              endsAt: isSnipe ? (auc.endsAt ?? Date.now()) + 120_000 : auc.endsAt,
              bids: [{ user: user.name, amount: newPrice, time: 'เมื่อสักครู่', bidder: buyerKey }, ...auc.bids],
            }
      )
    );
    triggerToast(
      isSnipe
        ? `เคาะราคาสำเร็จ ฿${newPrice.toLocaleString()}! (ต่อเวลา +2 นาทีอัตโนมัติป้องกันปาดหน้า)`
        : `เคาะราคาสำเร็จ! คุณนำอยู่ที่ ฿${newPrice.toLocaleString()}`
    );
    setCustomBidInput('');
  };

  // ชำระเงิน (จำลอง): สร้างคำสั่งซื้อให้ร้านและตัดสต็อก
  const checkoutShop = (shopId: string) => {
    const items = cartItems.filter(i => i.product.shopId === shopId);
    if (!canBuy || !user || !items.length) return;
    const wanted = (id: string) => items.filter(i => i.product.id === id).reduce((n, i) => n + i.qty, 0);
    const short = items.find(i => {
      const p = products.find(x => x.id === i.product.id);
      return !p || !visibleProducts.includes(p) || (p.stock ?? 0) < wanted(p.id);
    });
    if (short) {
      triggerToast(`"${short.product.title.slice(0, 20)}..." หมดหรือปิดการขายแล้ว`);
      return;
    }
    const pickup = items.every(i => i.deliveryMode === 'pickup');
    setOrders(prev => [
      {
        id: newOrderId(prev),
        shopId: items[0].product.shopId,
        buyerName: user.name,
        buyerKey,
        items: items.map(i => ({ productId: i.product.id, title: i.product.title, price: i.product.price, qty: i.qty, variant: i.variant, image: i.product.image })),
        shipping: pickup ? 0 : 60,
        pickup,
        status: 'paid',
        source: 'shop',
        createdAt: Date.now(),
        tracking: '',
      },
      ...prev,
    ]);
    setProducts(prev => prev.map(p => (wanted(p.id) ? { ...p, stock: Math.max(0, (p.stock ?? 0) - wanted(p.id)) } : p)));
    setCartItems(prev => prev.filter(i => i.product.shopId !== shopId));
    triggerToast(`ชำระเงิน (จำลอง) ให้ร้าน ${store.shops.find(s => s.id === shopId)?.name ?? items[0].product.shopName} แล้ว ดูสถานะได้ที่แท็บ "ฉัน"`);
  };

  // แชทระหว่างผู้ซื้อกับร้าน
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const openChat = (shopId: string, productId?: string) => {
    const id = `${shopId}:${buyerKey}`;
    setChats(prev =>
      prev.some(t => t.id === id)
        ? prev
        : [...prev, { id, shopId, buyerKey, buyerName: user?.name ?? '', unreadSeller: 0, unreadBuyer: 0, messages: [] }]
    );
    setActiveChatId(id);
    setPendingProductId(productId ?? null);
    router.push('/chat');
  };
  const [pendingProductId, setPendingProductId] = useState<string | null>(null);
  const sendMessage = (threadId: string, text: string, extra: { image?: string; productId?: string } = {}) => {
    const from = user?.role === 'seller' ? 'seller' : 'buyer';
    const ok = setChats(prev =>
      prev.map(t =>
        t.id !== threadId
          ? t
          : {
              ...t,
              messages: [...t.messages, { from, text, at: Date.now(), ...extra }],
              unreadSeller: from === 'buyer' ? t.unreadSeller + 1 : t.unreadSeller,
              unreadBuyer: from === 'seller' ? t.unreadBuyer + 1 : t.unreadBuyer,
            }
      )
    );
    if (!ok) triggerToast('พื้นที่เก็บข้อมูลเต็ม ส่งรูปไม่ได้');
  };
  const markRead = (threadId: string) => {
    const key = user?.role === 'seller' ? 'unreadSeller' : 'unreadBuyer';
    if (store.chats.find(t => t.id === threadId)?.[key]) {
      setChats(prev => prev.map(t => (t.id === threadId ? { ...t, [key]: 0 } : t)));
    }
  };
  const unreadChats = store.chats
    .filter(t => (user?.role === 'seller' ? t.shopId === SELLER_SHOP_ID : t.buyerKey === buyerKey))
    .reduce((n, t) => n + (user?.role === 'seller' ? t.unreadSeller : t.unreadBuyer), 0);

  // Add to Cart Handler (Per-Shop Grouping)
  const addToCart = (
    product: Product,
    deliveryMode: DeliveryMode = 'delivery',
    variantLabel: string | null = null,
    qtyToAdd = 1
  ) => {
    if (!canBuy) return;
    const chosenVariant = variantLabel || product.variants?.[0] || 'มาตรฐาน';
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        item =>
          item.product.id === product.id &&
          item.deliveryMode === deliveryMode &&
          item.variant === chosenVariant
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = { ...updated[existingIdx], qty: updated[existingIdx].qty + qtyToAdd };
        return updated;
      }
      return [...prev, { product, variant: chosenVariant, qty: qtyToAdd, deliveryMode }];
    });
    triggerToast(
      deliveryMode === 'pickup'
        ? `จองนัดรับหน้าร้าน "${product.title.slice(0, 18)}..." (${chosenVariant}) ค่าส่ง ฿0`
        : `เพิ่ม "${product.title.slice(0, 18)}..." (${chosenVariant}) x${qtyToAdd} ลงตะกร้าร้าน ${product.shopName}`
    );
  };

  // Group Cart Items by Shop (Shopee Style)
  const groupedCart = cartItems.reduce<Record<string, CartItem[]>>((acc, item) => {
    (acc[item.product.shopId] ??= []).push(item);
    return acc;
  }, {});

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  // Filtered Products for Home Feed
  const publicShops = store.shops.filter(s => (s.status ?? 'approved') === 'approved');
  const isOpenShop = (id: string) => publicShops.some(s => s.id === id);
  const liveProducts = products.filter(p => !p.deleted);
  const visibleProducts = liveProducts.filter(p => p.active !== false && !p.blocked && isOpenShop(p.shopId));
  const publicAuctions = auctions.filter(a => isOpenShop(a.shopId));

  // เปลี่ยนตลาดของร้าน แล้วอัปเดตชื่อตลาดในสินค้าและประมูลให้ตรงกัน
  const relocate = (next: typeof store.shops) => {
    const loc = (shopId: string) => {
      const s = next.find(x => x.id === shopId);
      return s && `${s.market} ${s.zoneLock}`;
    };
    store.setShops(() => next);
    setProducts(prev => prev.map(p => ({ ...p, marketLoc: loc(p.shopId) ?? p.marketLoc })));
    setAuctions(prev => prev.map(a => ({ ...a, marketLoc: loc(a.shopId) ?? a.marketLoc })));
  };
  const assignZone = (shopId: string, market: string) => {
    const zone = store.zones.find(z => z.market === market);
    relocate(store.shops.map(s => (s.id === shopId ? { ...s, market, zoneManual: true, mapCoords: zone?.map ?? s.mapCoords } : s)));
  };
  const saveZones = (zones: typeof store.zones, renamed?: { from: string; to: string }) => {
    store.setZones(() => zones);
    relocate(
      store.shops.map(s => {
        if (s.zoneManual) {
          const market = renamed && s.market === renamed.from ? renamed.to : s.market;
          return { ...s, market: zones.some(z => z.market === market) ? market : 'รอแอดมินจัดโซน' };
        }
        if (s.lat === undefined || s.lng === undefined) return s;
        const zone = zoneFor(s.lat, s.lng, zones);
        return { ...s, market: zone?.market ?? 'รอแอดมินจัดโซน', mapCoords: zone?.map ?? s.mapCoords };
      })
    );
  };
  const filteredProducts = visibleProducts.filter(p => {
    const matchesSearch =
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.species.includes(searchQuery) ||
      p.shopName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecies = selectedSpecies === 'ทั้งหมด' || p.species === selectedSpecies || p.species === 'ทั้งหมด';
    const matchesEquip = selectedEquipCat === 'ทั้งหมด' || p.equipCat === selectedEquipCat;

    if (selectedEquipCat !== 'ทั้งหมด') {
      return matchesSearch && p.type === 'equip' && matchesEquip;
    }
    if (selectedSpecies !== 'ทั้งหมด') {
      return matchesSearch && (p.species === selectedSpecies);
    }
    return matchesSearch;
  });

  const activeModalAuction = auctions.find(a => a.id === activeAuctionModalId);

  return {
    ...store,
    products: liveProducts,
    heldAmount: heldFor(),
    closeAuctionEarly,
    publicShops,
    publicAuctions,
    assignZone,
    saveZones,
    visibleProducts,
    orders,
    auctions,
    closeAuction,
    checkoutShop,
    buyerKey,
    activeChatId,
    setActiveChatId,
    pendingProductId,
    setPendingProductId,
    openChat,
    sendMessage,
    markRead,
    unreadChats,
    newOrderId,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedSpecies,
    setSelectedSpecies,
    selectedEquipCat,
    setSelectedEquipCat,
    auctionFilter,
    setAuctionFilter,
    marketFilter,
    setMarketFilter,
    setActiveAuctionModalId,
    selectedAngleId,
    setSelectedAngleId,
    customBidInput,
    setCustomBidInput,
    activeVideoIndex,
    setActiveVideoIndex,
    likedVideos,
    setLikedVideos,
    isCartOpen,
    setIsCartOpen,
    selectedShopModal,
    setSelectedShopModal,
    shopModalTab,
    setShopModalTab,
    activePdpProduct,
    setActivePdpProduct,
    pdpGalleryIdx,
    setPdpGalleryIdx,
    pdpSelectedVariant,
    setPdpSelectedVariant,
    pdpQty,
    setPdpQty,
    pdpReviewFilter,
    setPdpReviewFilter,
    pdpLiked,
    setPdpLiked,
    user,
    canBuy,
    members,
    authReady,
    login,
    loginByEmail,
    register,
    logout,
    depositBalance,
    setDepositBalance,
    toastMsg,
    triggerToast,
    openProductDetail,
    placeBid,
    addToCart,
    groupedCart,
    totalCartCount,
    setCartItems,
    filteredProducts,
    activeModalAuction
  };
}

const AppContext = createContext<ReturnType<typeof useAppState> | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  return <AppContext.Provider value={useAppState()}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
