'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, ImagePlus, Package, Send, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SELLER_SHOP_ID } from '@/data/seed';
import { fileToDataUrl } from '@/lib/image';
import { baht } from '@/lib/ui';

const QUICK = ['มีของครับ พร้อมส่ง', 'ขอบคุณที่สนใจครับ', 'สะดวกนัดรับหน้าร้านได้ครับ'];
const time = (at: number) => new Date(at).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });

export default function ChatView() {
  const { user, buyerKey, chats, shops, publicShops, products, activeChatId, setActiveChatId, pendingProductId, setPendingProductId, sendMessage, markRead, openProductDetail, openChat, triggerToast } = useApp();
  const [text, setText] = useState('');
  const [picking, setPicking] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);
  const isSeller = user?.role === 'seller';

  const threads = chats
    .filter(t => (isSeller ? t.shopId === SELLER_SHOP_ID : t.buyerKey === buyerKey))
    .sort((a, b) => (b.messages.at(-1)?.at ?? 0) - (a.messages.at(-1)?.at ?? 0));
  const thread = threads.find(t => t.id === activeChatId);
  const nameOf = (t: (typeof threads)[number]) => (isSeller ? t.buyerName : (shops.find(s => s.id === t.shopId)?.name ?? 'ร้านค้า'));
  const attachable = products.filter(p => p.shopId === thread?.shopId && p.active !== false && !p.blocked);
  const pending = products.find(p => p.id === pendingProductId && p.shopId === thread?.shopId);
  const unreadHere = thread ? (isSeller ? thread.unreadSeller : thread.unreadBuyer) : 0;

  useEffect(() => {
    if (thread) markRead(thread.id);
    bottom.current?.scrollIntoView({ block: 'nearest' });
  }, [thread?.id, thread?.messages.length, unreadHere]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!thread || (!text.trim() && !pending)) return;
    sendMessage(thread.id, text.trim(), pending ? { productId: pending.id } : {});
    setText('');
    setPendingProductId(null);
  };

  return (
    <div className="p-3">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs overflow-hidden grid grid-rows-[minmax(0,1fr)] md:grid-cols-[18rem_1fr] h-[calc(100dvh-10rem)] md:h-[calc(100dvh-8rem)]">
        <div className={`${thread ? 'hidden md:block' : ''} border-r border-slate-100 overflow-y-auto`}>
          <h1 className="p-3 text-base font-black">แชท</h1>
          {!isSeller && (
            <select value="" aria-label="เริ่มแชทกับร้าน" onChange={e => e.target.value && openChat(e.target.value)} className="mx-3 mb-2 w-[calc(100%-1.5rem)] px-3 py-2 rounded-xl border border-slate-300 text-sm">
              <option value="">+ เริ่มแชทกับร้าน...</option>
              {publicShops.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          )}
          {threads.length === 0 && <p className="px-3 text-sm text-slate-500">ยังไม่มีข้อความ</p>}
          {threads.map(t => {
            const unread = isSeller ? t.unreadSeller : t.unreadBuyer;
            const last = t.messages.at(-1);
            return (
              <button key={t.id} data-thread={t.id} onClick={() => setActiveChatId(t.id)} className={`w-full text-left px-3 py-2.5 flex items-center gap-2 ${t.id === thread?.id ? 'bg-sky-50' : 'hover:bg-slate-50'}`}>
                <span className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-black shrink-0">{nameOf(t).slice(0, 1)}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-bold truncate">{nameOf(t)}</span>
                  <span className="block text-xs text-slate-500 truncate">{last ? last.text || (last.image ? 'ส่งรูปภาพ' : 'แนบสินค้า') : 'เริ่มการสนทนา'}</span>
                </span>
                {unread > 0 && <span className="min-w-5 h-5 px-1 rounded-full bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center">{unread}</span>}
              </button>
            );
          })}
        </div>

        {!thread ? (
          <p className="hidden md:flex items-center justify-center text-sm text-slate-500">เลือกการสนทนา</p>
        ) : (
          <div className="flex flex-col min-h-0">
            <div className="p-3 border-b border-slate-100 flex items-center gap-2">
              <button onClick={() => setActiveChatId(null)} aria-label="กลับไปรายชื่อแชท" className="md:hidden p-1"><ChevronLeft className="w-5 h-5" /></button>
              <span className="text-sm font-extrabold truncate">{nameOf(thread)}</span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2 bg-surface">
              {thread.messages.map((m, i) => {
                const own = m.from === (isSeller ? 'seller' : 'buyer');
                const product = products.find(p => p.id === m.productId);
                const seen = own && i === thread.messages.length - 1 && (isSeller ? thread.unreadBuyer : thread.unreadSeller) === 0;
                return (
                  <div key={i} className={`flex flex-col ${own ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm break-words ${own ? 'bg-brand text-white' : 'bg-white border border-slate-200'}`}>
                      {product && (
                        <button onClick={() => openProductDetail(product)} className="flex items-center gap-2 mb-1 p-1.5 rounded-xl bg-white text-slate-900 text-left">
                          <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <span className="text-xs"><span className="block line-clamp-1 font-bold">{product.title}</span>{baht(product.price)}</span>
                        </button>
                      )}
                      {m.productId && !product && <span className="text-xs italic opacity-70">สินค้าที่แนบถูกลบแล้ว</span>}
                      {m.image &&<img src={m.image} alt="รูปที่ส่ง" className="rounded-xl max-h-48 mb-1" />}
                      {m.text}
                    </div>
                    <span className="text-[11px] text-slate-400 mt-0.5">{time(m.at)}{seen && ' • อ่านแล้ว'}</span>
                  </div>
                );
              })}
              <div ref={bottom} />
            </div>

            {isSeller && (
              <div className="flex gap-1.5 overflow-x-auto px-3 pt-2">
                {QUICK.map(q => <button key={q} onClick={() => sendMessage(thread.id, q)} className="shrink-0 px-3 py-1 rounded-full border border-slate-200 text-xs text-slate-600">{q}</button>)}
              </div>
            )}
            {pending && (
              <div className="flex items-center gap-2 px-3 pt-2 text-xs">
                <span className="truncate">แนบ: {pending.title}</span>
                <button onClick={() => setPendingProductId(null)} aria-label="เอาสินค้าที่แนบออก"><X className="w-4 h-4" /></button>
              </div>
            )}
            {picking && (
              <div className="mx-3 mt-2 max-h-32 overflow-y-auto border border-slate-200 rounded-xl">
                {attachable.length === 0 && <p className="p-2 text-xs text-slate-500">ร้านนี้ยังไม่มีสินค้า</p>}
                {attachable.map(p => <button key={p.id} onClick={() => { setPendingProductId(p.id); setPicking(false); }} className="block w-full text-left px-3 py-1.5 text-xs truncate hover:bg-sky-50">{p.title}</button>)}
              </div>
            )}

            <form onSubmit={send} className="p-3 flex items-center gap-1.5">
              <label aria-label="ส่งรูป" className="p-2 rounded-full hover:bg-slate-100 cursor-pointer">
                <ImagePlus className="w-5 h-5 text-brand" />
                <input type="file" accept="image/*" className="sr-only" onChange={async e => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  try { sendMessage(thread.id, '', { image: await fileToDataUrl(file, 480) }); } catch { triggerToast('เปิดรูปนี้ไม่ได้'); }
                }} />
              </label>
              <button type="button" onClick={() => setPicking(v => !v)} aria-label="แนบสินค้า" className="p-2 rounded-full hover:bg-slate-100"><Package className="w-5 h-5 text-brand" /></button>
              <input value={text} onChange={e => setText(e.target.value)} placeholder="พิมพ์ข้อความ" aria-label="พิมพ์ข้อความ" className="flex-1 min-w-0 px-4 py-2 rounded-full bg-slate-100 text-sm" />
              <button type="submit" aria-label="ส่ง" className="p-2.5 rounded-full bg-brand text-white"><Send className="w-4 h-4" /></button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
