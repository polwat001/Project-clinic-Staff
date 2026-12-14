'use client';

import { MessageCircle, ShoppingCart, Clock, Heart, Share2, ShoppingBag, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TIKTOK_FEED } from '@/data/tiktokFeed';
import { formatTime } from '@/lib/formatTime';

export default function ClipFeed() {
  const { shops: shopList, visibleProducts: catalog, canBuy, auctions, activeVideoIndex, setActiveVideoIndex, likedVideos, setLikedVideos, setIsCartOpen, setSelectedShopModal, triggerToast, openProductDetail, placeBid, addToCart, totalCartCount } = useApp();

  return (
    <div className="relative h-full bg-black text-white flex flex-col justify-between overflow-hidden md:rounded-2xl md:shadow-2xl">
      {/* Top Overlay Tabs */}
      <div className="absolute top-0 left-0 right-0 z-30 pt-4 pb-3 px-4 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between">
        <span className="text-xs bg-rose-600 px-2 py-0.5 rounded font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" /> LIVE SHOP
        </span>
        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="text-white/60">กำลังติดตาม</span>
          <span className="text-white border-b-2 border-white pb-0.5">คลิป & ประมูลสด</span>
        </div>
        {canBuy && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 bg-black/40 rounded-full"
          >
            <ShoppingCart className="w-4 h-4 text-white" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand text-white text-[11px] font-bold px-1 rounded-full">
                {totalCartCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Active Video Canvas */}
      {(() => {
        const vid = TIKTOK_FEED[activeVideoIndex];
        const linkedAuction = vid.anchorType === 'auction'
          ? auctions.find(a => a.id === vid.auctionId)
          : null;
        const linkedProduct = vid.anchorType === 'product'
          ? catalog.find(p => p.id === vid.productId)
          : null;
        const isLiked = !!likedVideos[vid.id];

        return (
          <div className={`relative flex-1 bg-gradient-to-br ${vid.bgClass} flex flex-col items-center justify-center overflow-hidden`}>
            <img
              src={vid.image}
              alt={vid.shopName}
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
            <span className="relative z-10 mt-auto mb-auto text-xs bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-cyan-200 border border-white/15">
              วิดีโอปลาตัวจริง • คลิปที่ {activeVideoIndex + 1} / {TIKTOK_FEED.length}
            </span>

            <div className="absolute top-16 right-3 z-30 flex flex-col gap-1.5">
              {TIKTOK_FEED.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveVideoIndex(idx)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border transition ${
                    activeVideoIndex === idx
                      ? 'bg-brand text-white border-white'
                      : 'bg-black/50 text-white/70 border-white/20'
                  }`}
                >
                  คลิป {idx + 1}
                </button>
              ))}
            </div>

            <div className="absolute right-3 bottom-44 z-30 flex flex-col items-center gap-4">
              <button
                onClick={() => {
                  const shopObj = shopList.find(s => s.id === vid.shopId);
                  if (shopObj) setSelectedShopModal(shopObj);
                }}
                className="relative w-11 h-11 rounded-full bg-white text-slate-900 flex items-center justify-center border-2 border-brand shadow-lg"
              >
                <img
                  src={vid.image}
                  alt={vid.shopName}
                  className="w-full h-full rounded-full object-cover"
                />
                <span className="absolute -bottom-1.5 bg-brand text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-black">
                  +
                </span>
              </button>

              <button
                onClick={() => setLikedVideos(prev => ({ ...prev, [vid.id]: !prev[vid.id] }))}
                className="flex flex-col items-center"
              >
                <Heart className={`w-7 h-7 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                <span className="text-xs font-bold mt-0.5">{vid.likes}</span>
              </button>

              <button
                onClick={() => triggerToast('เปิดช่องคอมเมนต์ & สอบถามฟาร์ม')}
                className="flex flex-col items-center"
              >
                <MessageCircle className="w-7 h-7 text-white" />
                <span className="text-xs font-bold mt-0.5">{vid.comments}</span>
              </button>

              <button
                onClick={() => triggerToast('คัดลอกลิงก์คลิปปลาสวยมาร์เก็ตแล้ว')}
                className="flex flex-col items-center"
              >
                <Share2 className="w-7 h-7 text-white" />
                <span className="text-xs font-bold mt-0.5">{vid.shares}</span>
              </button>
            </div>

            <div className="absolute bottom-3 left-3 right-16 z-30 space-y-2">
              <div className="space-y-1 max-h-28 overflow-hidden">
                {vid.liveChat.map((chat, i) => (
                  <div key={i} className="bg-black/45 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs w-fit max-w-full">
                    <span className="font-bold text-amber-300 mr-1.5">{chat.user}:</span>
                    <span className="text-white/95">{chat.text}</span>
                  </div>
                ))}
              </div>

              {linkedAuction && (
                <div className="bg-white text-slate-900 rounded-xl p-2.5 shadow-2xl border-l-4 border-brand flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="bg-rose-600 text-white text-[11px] font-black px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" /> {formatTime(linkedAuction.timeLeft)}
                      </span>
                      <span className="text-xs font-bold text-slate-500 truncate">
                        ปัจจุบัน ฿{linkedAuction.currentBid.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs font-extrabold text-slate-900 truncate mt-0.5">
                      {linkedAuction.title}
                    </p>
                  </div>
                  {canBuy && (
                    <button
                      onClick={() => placeBid(linkedAuction.id, linkedAuction.minStep)}
                      className="px-3 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-black shrink-0 shadow active:scale-95 transition"
                    >
                      +฿{linkedAuction.minStep} บิดด่วน
                    </button>
                  )}
                </div>
              )}

              {linkedProduct && (
                <div
                  onClick={() => openProductDetail(linkedProduct)}
                  className="bg-white text-slate-900 rounded-xl p-2.5 shadow-2xl border-l-4 border-teal-500 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="bg-teal-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                      <ShoppingBag className="w-3 h-3" /> ซื้อในคลิปทันที • ฿{linkedProduct.price}
                    </span>
                    <p className="text-xs font-extrabold text-slate-900 truncate mt-0.5">
                      {linkedProduct.title}
                    </p>
                  </div>
                  {canBuy && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(linkedProduct, 'delivery');
                      }}
                      className="px-3 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-black shrink-0 shadow active:scale-95 transition"
                    >
                      ใส่ตะกร้า
                    </button>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-extrabold text-white">{vid.shopName}</span>
                  <span className="text-[11px] bg-white/20 px-1.5 py-0.5 rounded text-cyan-200 inline-flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5" /> {vid.marketLoc}
                  </span>
                </div>
                <p className="text-xs text-white/90 line-clamp-2 mt-0.5 leading-snug">
                  {vid.caption}
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
