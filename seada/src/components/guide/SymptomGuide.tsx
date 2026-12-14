'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Pill } from 'lucide-react';
import ProductGrid from '@/components/home/ProductGrid';
import { SYMPTOMS } from '@/data/guides';
import { useApp } from '@/context/AppContext';

export default function SymptomGuide() {
  const { visibleProducts } = useApp();
  const [symptomId, setSymptomId] = useState(SYMPTOMS[0].id);
  const symptom = SYMPTOMS.find(s => s.id === symptomId) ?? SYMPTOMS[0];
  const products = visibleProducts.filter(p => symptom.productIds.includes(p.id));

  return (
    <div className="space-y-2.5">
      <div className="bg-white p-3 shadow-xs">
        <h1 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
          <Pill className="w-4 h-4 text-brand" /> ปลามีอาการแบบไหน
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">เลือกอาการ แล้วดูสาเหตุที่พบบ่อยและของที่ใช้ดูแล</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 mt-2.5">
          {SYMPTOMS.map(s => (
            <button
              key={s.id}
              onClick={() => setSymptomId(s.id)}
              aria-pressed={s.id === symptom.id}
              className={`text-left p-2.5 rounded-xl border transition ${
                s.id === symptom.id
                  ? 'border-brand bg-brand/5'
                  : 'border-slate-200 bg-slate-50 hover:border-sky-300'
              }`}
            >
              <span className="block text-xs font-extrabold text-slate-900">{s.title}</span>
              <span className="block text-xs text-slate-500 mt-0.5">{s.signs}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-3">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2.5">
          <h2 className="text-xs font-extrabold text-slate-900">{symptom.title}</h2>
          {symptom.image && (
            <img
              src={symptom.image}
              alt={`ตัวอย่างอาการ${symptom.title}`}
              className="w-full h-48 sm:h-64 object-contain rounded-xl bg-slate-900"
            />
          )}
          <p className="text-xs text-slate-600">
            <strong className="text-slate-900">สาเหตุที่พบบ่อย:</strong> {symptom.cause}
          </p>
          <div>
            <h3 className="text-xs font-extrabold text-slate-900">ดูแลเบื้องต้น</h3>
            <ol className="list-decimal pl-4 mt-1 space-y-0.5 text-xs text-slate-600">
              {symptom.care.map(step => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-2.5">
            ข้อมูลนี้ช่วยเลือกสินค้าเบื้องต้น ไม่ใช่การวินิจฉัย ใช้ยาตามฉลาก ไม่ผสมยาหลายชนิดพร้อมกัน
            และปรึกษาสัตวแพทย์สัตว์น้ำหากอาการไม่ดีขึ้นใน 3–5 วัน
          </p>
        </div>
      </div>

      <ProductGrid title="ยาและอุปกรณ์ที่ใช้" products={products} />
      <p className="text-center text-xs text-slate-500">
        <Link href="/credits" className="underline">เครดิตภาพ</Link>
      </p>
    </div>
  );
}
