'use client';

import { Gavel, Truck, Package, Camera } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import MyOrders from '@/components/me/MyOrders';

export default function BuyerPanel() {
  const { heldAmount, depositBalance, setDepositBalance, triggerToast } = useApp();

  return (
    <div className="px-3 space-y-3">
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-500 block">กระเป๋าเงินมัดจำประมูล (Auction Wallet)</span>
          <span className="text-xl font-black text-slate-900">฿{depositBalance.toLocaleString()}</span>
          <span className="text-xs text-emerald-600 block mt-0.5">
            ✓ วงเงินประมูลคงเหลือ ฿{Math.max(0, depositBalance * 10 - heldAmount).toLocaleString()}
            {heldAmount > 0 && ` (ถูกกันไว้ ฿${heldAmount.toLocaleString()})`}
          </span>
        </div>
        <button
          onClick={() => {
            setDepositBalance(prev => prev + 1000);
            triggerToast('เติมเงินมัดจำประมูล +฿1,000 เรียบร้อย');
          }}
          className="px-3.5 py-2 rounded-xl bg-brand text-white text-xs font-bold"
        >
          + เติมมัดจำ
        </button>
      </div>

      <MyOrders />

      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs">
        <h3 className="text-xs font-extrabold text-slate-800 mb-3">การซื้อและการประมูลของฉัน</h3>
        <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold text-slate-600">
          <div className="p-2 rounded-xl bg-sky-50 text-brand">
            <Gavel className="w-5 h-5 mx-auto mb-1" />
            กำลังบิด (2)
          </div>
          <div className="p-2 rounded-xl bg-slate-50">
            <Package className="w-5 h-5 mx-auto mb-1 text-slate-700" />
            รอแพ็กปลา (1)
          </div>
          <div className="p-2 rounded-xl bg-slate-50">
            <Truck className="w-5 h-5 mx-auto mb-1 text-cyan-600" />
            ส่งด่วนปลาเป็น
          </div>
          <div
            onClick={() =>
              triggerToast('เปิดกล้องถ่ายวิดีโอแกะกล่องต่อเนื่องเพื่อยืนยันรับปลา / เคลม DOA')
            }
            className="p-2 rounded-xl bg-emerald-50 text-emerald-700 cursor-pointer"
          >
            <Camera className="w-5 h-5 mx-auto mb-1" />
            ถ่ายคลิปเปิดกล่อง
          </div>
        </div>
      </div>
    </div>
  );
}
