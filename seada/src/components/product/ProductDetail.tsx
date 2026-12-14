'use client';

import { MessageCircle, ShoppingCart, Heart, Share2, CheckCircle2, ShieldCheck, Truck, Star, ChevronLeft, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ProductDetail() {
  const { openChat, shops: shopList, canBuy, setIsCartOpen, setSelectedShopModal, setShopModalTab, activePdpProduct, setActivePdpProduct, pdpGalleryIdx, setPdpGalleryIdx, pdpSelectedVariant, setPdpSelectedVariant, pdpQty, setPdpQty, pdpReviewFilter, setPdpReviewFilter, pdpLiked, setPdpLiked, triggerToast, addToCart, totalCartCount } = useApp();
  if (!activePdpProduct) return null;

  const shopInfo = shopList.find(s => s.id === activePdpProduct.shopId) || shopList[0];
  const gallery = activePdpProduct.gallery || [
    { label: 'ภาพหลัก', note: activePdpProduct.specs, image: activePdpProduct.image }
  ];
  const activeSlide = gallery[pdpGalleryIdx] || gallery[0];
  const variants = activePdpProduct.variants || ['มาตรฐาน'];
  const reviews = activePdpProduct.reviews || [];
  const filteredReviews = reviews.filter(r => {
    if (pdpReviewFilter === '5') return r.rating === 5;
    if (pdpReviewFilter === 'photo') return r.imgs && r.imgs.length > 0;
    return true;
  });
  const isProdLiked = !!pdpLiked[activePdpProduct.id];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4">
      <div className="bg-surface w-full h-full sm:h-auto sm:max-h-[92dvh] sm:max-w-3xl sm:rounded-2xl sm:shadow-2xl flex flex-col overflow-hidden">
      {/* Top PDP Header Bar */}
      <div className="bg-white/95 backdrop-blur-xs border-b border-slate-200 px-3 py-2.5 flex items-center justify-between shrink-0 z-20">
        <button
          onClick={() => setActivePdpProduct(null)}
          className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
          aria-label="ย้อนกลับ"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-extrabold text-slate-900 truncate px-2">
          รายละเอียดสินค้า
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => triggerToast('คัดลอกลิงก์สินค้าเรียบร้อย')}
            className="p-1.5 rounded-full bg-slate-100 text-slate-700"
          >
            <Share2 className="w-4 h-4" />
          </button>
          {canBuy && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 rounded-full bg-slate-100 text-slate-700"
            >
              <ShoppingCart className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand text-white text-[11px] font-black px-1 rounded-full">
                  {totalCartCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Shopee-Style PDP Body */}
      <div className="flex-1 overflow-y-auto pb-4 space-y-2">
        {/* 1. Image / Media Gallery + Thumbnails Strip */}
        <div className="bg-white">
          <div className="relative h-64 sm:h-80 bg-slate-900 flex flex-col items-center justify-end overflow-hidden">
            <img
              src={activeSlide.image}
              alt={activeSlide.label}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 w-full bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 flex items-end justify-between gap-2">
              <span className="text-xs bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-full">
                {activeSlide.label}: {activeSlide.note}
              </span>
              <span className="bg-black/60 text-white text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                {pdpGalleryIdx + 1} / {gallery.length}
              </span>
            </div>
          </div>

          {/* Thumbnail Selector Row */}
          <div className="flex gap-2 px-3 py-2 overflow-x-auto border-t border-slate-100">
            {gallery.map((g, idx) => (
              <button
                key={idx}
                onClick={() => setPdpGalleryIdx(idx)}
                className={`w-16 h-16 rounded-lg border-2 overflow-hidden relative shrink-0 transition ${
                  pdpGalleryIdx === idx
                    ? 'border-brand'
                    : 'border-slate-200 opacity-75'
                }`}
              >
                <img src={g.image} alt={g.label} className="w-full h-full object-cover" />
                <span className="absolute bottom-0 left-0 right-0 bg-black/65 text-white text-[11px] font-bold truncate px-1 py-0.5 text-center">
                  {g.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Price, Title, Rating & Sold Count */}
        <div className="bg-white p-3.5 space-y-2">
          <div className="flex items-center justify-between bg-gradient-to-r from-brand to-brand-bright text-white px-3 py-2 rounded-xl">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black">฿{activePdpProduct.price.toLocaleString()}</span>
              <span className="text-xs line-through text-sky-100">
                ฿{activePdpProduct.originalPrice.toLocaleString()}
              </span>
            </div>
            <span className="text-xs font-extrabold bg-white/20 px-2 py-0.5 rounded-full">
              {activePdpProduct.badge}
            </span>
          </div>

          <div className="flex items-start justify-between gap-2 pt-1">
            <h1 className="text-sm font-extrabold text-slate-900 leading-snug">
              {activePdpProduct.title}
            </h1>
            <button
              onClick={() => setPdpLiked(prev => ({ ...prev, [activePdpProduct.id]: !prev[activePdpProduct.id] }))}
              className="p-1.5 rounded-full bg-slate-100 shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${
                  isProdLiked ? 'fill-brand text-brand' : 'text-slate-500'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
            <div className="flex items-center gap-1.5">
              <span className="text-brand font-extrabold flex items-center gap-0.5">
                {activePdpProduct.rating} <Star className="w-3.5 h-3.5 fill-brand text-brand" />
              </span>
              <span className="underline text-slate-500">
                ({activePdpProduct.reviewCount} รีวิว)
              </span>
            </div>
            <span className="font-semibold text-slate-700">{activePdpProduct.sold}</span>
          </div>
        </div>

        {/* 3. Variant / Option Selector + Quantity (สไตล์ Shopee) */}
        <div className="bg-white p-3.5 space-y-3">
          <div>
            <span className="text-xs font-extrabold text-slate-800 block mb-2">
              ตัวเลือกสินค้า / ขนาด / รูปแบบการรับ
            </span>
            <div className="flex flex-wrap gap-1.5">
              {variants.map(v => (
                <button
                  key={v}
                  onClick={() => setPdpSelectedVariant(v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    pdpSelectedVariant === v
                      ? 'border-brand bg-sky-50 text-brand'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-xs font-extrabold text-slate-800">จำนวน</span>
            <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setPdpQty(q => Math.max(1, q - 1))}
                className="px-2.5 py-1 bg-slate-50 text-slate-700 font-bold text-xs"
              >
                -
              </button>
              <span className="px-3 py-1 text-xs font-extrabold text-slate-900">{pdpQty}</span>
              <button
                onClick={() => setPdpQty(q => q + 1)}
                className="px-2.5 py-1 bg-slate-50 text-slate-700 font-bold text-xs"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* 4. Shipping & Live Fish / Market Pickup Info */}
        <div className="bg-white p-3.5 space-y-2 text-xs">
          <div className="flex items-start gap-2.5">
            <Truck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-800">
                {activePdpProduct.isLiveFish
                  ? 'จัดส่งด่วนปลาเป็นอัดออกซิเจน / นัดรับหน้าร้านในตลาด'
                  : 'จัดส่งมาตรฐาน / ส่งด่วน / นัดรับหน้าร้านค่าส่ง ฿0'}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                พิกัดต้นทาง: {activePdpProduct.marketLoc}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 pt-2 border-t border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600">
              {activePdpProduct.isLiveFish
                ? 'คุ้มครองปลาตายระหว่างส่ง (DOA) 100% เมื่อถ่ายวิดีโอต่อเนื่องตั้งแต่เริ่มเปิดกล่อง'
                : 'คุ้มครองสินค้าโดยระบบพักเงินกลาง จนกว่าผู้ซื้อจะกดยืนยันรับสินค้า'}
            </p>
          </div>
        </div>

        {/* 5. Shop Profile Card (สไตล์ Shopee Store Bar + ปุ่มดูร้าน / แชท) */}
        <div className="bg-white p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-11 h-11 rounded-full bg-slate-100 overflow-hidden border border-slate-200 shrink-0">
                <img
                  src={shopInfo.image}
                  alt={shopInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold text-slate-900 truncate flex items-center gap-1">
                  {shopInfo.name}
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                </h3>
                <p className="text-xs text-slate-500 truncate flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-brand shrink-0" />
                  <span className="truncate">{shopInfo.market} • {shopInfo.zoneLock}</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setActivePdpProduct(null);
                setSelectedShopModal(shopInfo);
                setShopModalTab('products');
              }}
              className="px-2.5 py-1.5 rounded-lg border border-brand text-brand text-xs font-extrabold shrink-0"
            >
              ดูร้านค้า
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
            <div>
              <span className="font-extrabold text-brand block">{shopInfo.rating}</span>
              <span className="text-slate-500">คะแนนร้าน</span>
            </div>
            <div>
              <span className="font-extrabold text-slate-800 block">{shopInfo.productCount}</span>
              <span className="text-slate-500">รายการสินค้า</span>
            </div>
            <div>
              <span className="font-extrabold text-slate-800 block">{shopInfo.responseRate}</span>
              <span className="text-slate-500">อัตราตอบแชท</span>
            </div>
          </div>
        </div>

        {/* 6. Product Specifications & Full Description */}
        <div className="bg-white p-3.5 space-y-3">
          <h2 className="text-xs font-extrabold text-slate-900 bg-slate-50 px-2.5 py-1.5 rounded-lg">
            ข้อมูลจำเพาะของสินค้า
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {(activePdpProduct.specTable || []).map((row, i) => (
              <div key={i} className="py-1.5 flex gap-3">
                <span className="text-slate-400 w-24 shrink-0 text-xs">{row.k}</span>
                <span className="text-slate-800 font-medium text-xs">{row.v}</span>
              </div>
            ))}
          </div>

          <h2 className="text-xs font-extrabold text-slate-900 bg-slate-50 px-2.5 py-1.5 rounded-lg pt-2">
            รายละเอียดสินค้า
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
            {activePdpProduct.description}
          </p>
        </div>

        {/* 7. Customer Reviews & Rating Summary (สไตล์ Shopee Review Section) */}
        <div className="bg-white p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold text-slate-900">
              คะแนนของสินค้า ({activePdpProduct.reviewCount})
            </h2>
            <span className="text-xs font-black text-brand">
              {activePdpProduct.rating} เต็ม 5
            </span>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-1.5">
            {[
              { id: 'all', label: 'ทั้งหมด' },
              { id: '5', label: '5 ดาว' },
              { id: 'photo', label: 'มีรูปภาพ/วิดีโอ' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setPdpReviewFilter(f.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold border ${
                  pdpReviewFilter === f.id
                    ? 'border-brand bg-sky-50 text-brand'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Review Items */}
          <div className="space-y-3 divide-y divide-slate-100">
            {filteredReviews.map((rev, idx) => (
              <div key={idx} className={idx > 0 ? 'pt-3' : ''}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">{rev.user}</span>
                  <span className="text-xs text-slate-400">{rev.date}</span>
                </div>
                <div className="flex items-center gap-0.5 my-0.5">
                  {Array.from({ length: rev.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="w-3 h-3 fill-brand text-brand" />
                  ))}
                </div>
                <p className="text-xs text-slate-400 mb-1">ตัวเลือก: {rev.variant}</p>
                <p className="text-xs text-slate-700 leading-snug">{rev.comment}</p>
                {rev.imgs && rev.imgs.length > 0 && (
                  <div className="flex gap-1.5 mt-2">
                    {rev.imgs.map((imgSrc, mIdx) => (
                      <div
                        key={mIdx}
                        className="w-14 h-14 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0"
                      >
                        <img src={imgSrc} alt="รีวิวสินค้า" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Shopee Action Bar (แชทเลย | นัดรับ ฿0 | เพิ่มลงตะกร้า) */}
      {canBuy && (
        <div className="shrink-0 bg-white border-t border-slate-200 p-2 sm:px-4 flex items-center gap-1.5 z-30 shadow-[0_-4px_15px_rgba(0,0,0,0.08)]">
          <button
            onClick={() => {
            openChat(activePdpProduct.shopId, activePdpProduct.id);
            setActivePdpProduct(null);
          }}
            className="px-2.5 py-2 rounded-xl bg-teal-600 text-white flex flex-col items-center justify-center text-[11px] font-bold shrink-0"
          >
            <MessageCircle className="w-4 h-4 mb-0.5" />
            แชทเลย
          </button>
          <button
            onClick={() => {
              addToCart(activePdpProduct, 'pickup', pdpSelectedVariant, pdpQty);
              setActivePdpProduct(null);
            }}
            className="px-2.5 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-extrabold shrink-0 flex items-center gap-1"
          >
            <MapPin className="w-3.5 h-3.5" /> นัดรับ ฿0
          </button>
          <button
            onClick={() => {
              addToCart(activePdpProduct, 'delivery', pdpSelectedVariant, pdpQty);
              setActivePdpProduct(null);
              setIsCartOpen(true);
            }}
            className="flex-1 py-2.5 px-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-xs font-extrabold shadow"
          >
            เพิ่มลงตะกร้า • ฿{(activePdpProduct.price * pdpQty).toLocaleString()}
          </button>
        </div>
      )}
      </div>
    </div>
  );
}
