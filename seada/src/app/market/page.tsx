import MarketMap from '@/components/market/MarketMap';
import ShopList from '@/components/market/ShopList';

export default function MarketPage() {
  return (
    <div className="p-3 space-y-3">
      <MarketMap />
      <ShopList />
    </div>
  );
}
