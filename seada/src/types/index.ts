export type Tab = 'home' | 'tiktok' | 'auction' | 'market' | 'me';
export type Role = 'buyer' | 'seller' | 'admin';

export interface User {
  role: Role;
  name: string;
  status: string;
  email?: string;
}
export type ShopModalTab = 'products' | 'blogs';
export type DeliveryMode = 'delivery' | 'pickup';

export type CategoryIcon = 'gavel' | 'fish' | 'utensils' | 'pill' | 'settings' | 'map-pin';

export interface Category {
  id: string;
  label: string;
  icon: CategoryIcon;
  color: string;
  badge?: string;
}

export interface Auction {
  id: string;
  title: string;
  species: string;
  size: string;
  age: string;
  gender: string;
  shopId: string;
  shopName: string;
  marketLoc: string;
  currentBid: number;
  minStep: number;
  bidCount: number;
  timeLeft: number;
  image: string;
  bgGradient: string;
  status: string;
  angles: { id: string; name: string; desc: string }[];
  bids: { user: string; amount: number; time: string; bidder?: string }[];
  endsAt?: number;
  startPrice?: number;
  closed?: boolean;
}

export interface Product {
  id: string;
  type: string;
  species: string;
  equipCat: string;
  title: string;
  price: number;
  originalPrice: number;
  sold: string;
  rating: string;
  reviewCount: number;
  shopId: string;
  shopName: string;
  marketLoc: string;
  badge: string;
  isLiveFish: boolean;
  image: string;
  specs: string;
  stock?: number;
  active?: boolean;
  blocked?: string;
  deleted?: boolean;
  variants?: string[];
  gallery?: { label: string; note: string; image: string }[];
  specTable?: { k: string; v: string }[];
  description?: string;
  reviews?: {
    user: string;
    rating: number;
    variant: string;
    date: string;
    comment: string;
    imgs?: string[];
  }[];
}

export interface FeedVideo {
  id: string;
  shopId: string;
  shopName: string;
  shopBadge: string;
  marketLoc: string;
  caption: string;
  likes: string;
  comments: string;
  shares: string;
  image: string;
  bgClass: string;
  anchorType: 'auction' | 'product';
  auctionId?: string;
  productId?: string;
  liveChat: { user: string; text: string }[];
}

export interface Shop {
  id: string;
  name: string;
  market: string;
  zoneLock: string;
  openHours: string;
  distance: string;
  rating: string;
  reviewsTotal: string;
  productCount: number;
  responseRate: string;
  followers: string;
  verified: boolean;
  pickupAvailable: boolean;
  image: string;
  mapCoords: { top: string; left: string };
  blogs: { id: string; title: string; readTime: string }[];
  status?: 'approved' | 'pending' | 'suspended';
  zoneManual?: boolean;
  lat?: number;
  lng?: number;
  phone?: string;
  description?: string;
}

export type OrderStatus = 'pending' | 'paid' | 'packing' | 'shipped' | 'ready' | 'done' | 'cancelled';

export interface Order {
  id: string;
  shopId: string;
  buyerName: string;
  buyerKey: string;
  items: { productId: string; title: string; price: number; qty: number; variant: string; image: string }[];
  shipping: number;
  pickup: boolean;
  status: OrderStatus;
  source: 'shop' | 'auction';
  claim?: { reason: string; status: 'open' | 'refunded' | 'rejected'; note: string };
  createdAt: number;
  tracking: string;
}

export interface Zone {
  id: string;
  market: string;
  lat: number;
  lng: number;
  radiusKm: number;
  map: { top: string; left: string };
}

export interface ChatMessage {
  from: 'buyer' | 'seller';
  text: string;
  at: number;
  image?: string;
  productId?: string;
}

export interface ChatThread {
  id: string;
  shopId: string;
  buyerKey: string;
  buyerName: string;
  unreadSeller: number;
  unreadBuyer: number;
  messages: ChatMessage[];
}

export interface FoodGuide {
  species: string;
  protein: string;
  frequency: string;
  form: string;
  tip: string;
}

export interface Symptom {
  id: string;
  title: string;
  signs: string;
  cause: string;
  care: string[];
  productIds: string[];
  image?: string;
}

export interface CartItem {
  product: Product;
  variant: string;
  qty: number;
  deliveryMode: DeliveryMode;
}
