'use client';

import { Store, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function CartSheet() {
  const { isCartOpen, setIsCartOpen, shops, checkoutShop, groupedCart, totalCartCount } = useApp();
  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end sm:items-center sm:justify-center sm:p-4">
      <div className="bg-surface w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[85dvh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-3.5 bg-white border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900">
            ตะกร้าสินค้าแยกตามร้านค้า ({totalCartCount} ชิ้น)
          </h3>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full bg-slate-100 text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {Object.keys(groupedCart).length === 0 ? (
            <p className="text-center text-xs text-slate-500 py-10">ยังไม่มีสินค้าในตะกร้า</p>
          ) : (
            Object.entries(groupedCart).map(([shopId, items]) => {
              const shopName = shops.find(s => s.id === shopId)?.name ?? items[0].product.shopName;
              const shopSubtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
              const hasPickup = items.every(i => i.deliveryMode === 'pickup');
              const shippingFee = hasPickup ? 0 : 60;

              return (
                <div key={shopId} className="bg-white rounded-2xl p-3 border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                      <Store className="w-3.5 h-3.5 text-brand" /> {shopName}
                    </span>
                    <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded">
                      {hasPickup ? 'นัดรับหน้าร้าน ฿0' : `ค่าส่งแยกร้าน ฿${shippingFee}`}
                    </span>
                  </div>

                  {items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 truncate">{item.product.title}</p>
                          <span className="text-xs text-slate-500">
                            {item.variant} • ฿{item.product.price} x {item.qty} ({item.deliveryMode === 'pickup' ? 'รับหน้าร้าน' : 'จัดส่ง'})
                          </span>
                        </div>
                      </div>
                      <span className="font-black text-brand shrink-0">
                        ฿{(item.product.price * item.qty).toLocaleString()}
                      </span>
                    </div>
                  ))}

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      รวมร้านนี้: <strong className="text-slate-900">฿{(shopSubtotal + shippingFee).toLocaleString()}</strong>
                    </span>
                    <button
                      onClick={() => {
                        checkoutShop(shopId);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-extrabold"
                    >
                      ชำระเงินร้านนี้
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
