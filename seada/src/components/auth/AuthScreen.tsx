'use client';

import { useState, type FormEvent } from 'react';
import { Fish, Store, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DEMO_ACCOUNTS } from '@/data/roles';

const ICONS = { buyer: Fish, seller: Store, admin: ShieldCheck };
const INPUT = 'w-full px-3 py-2 rounded-xl border border-slate-300 text-sm mt-1';

export default function AuthScreen() {
  const { login, loginByEmail, register } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [newRole, setNewRole] = useState<'buyer' | 'seller'>('buyer');
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      if (!loginByEmail(email)) setError('ไม่พบบัญชีนี้หรือบัญชีถูกระงับ');
    } else if (!name.trim()) {
      setError('กรุณากรอกชื่อ');
    } else if (!register(name, email, newRole)) {
      setError('อีเมลนี้สมัครไว้แล้ว กรุณาเข้าสู่ระบบ');
    }
  };

  return (
    <main className="min-h-dvh bg-gradient-to-b from-brand to-brand-bright flex flex-col items-center justify-center p-4">
      <h1 className="text-white text-2xl font-black flex items-center gap-2 mb-4">
        <Fish className="w-7 h-7" /> ปลาสวยมาร์เก็ต
      </h1>

      <div className="w-full max-w-md bg-white rounded-2xl p-4 shadow-2xl space-y-3">
        <div className="flex border-b border-slate-200 text-sm font-bold">
          {[
            { id: 'login' as const, label: 'เข้าสู่ระบบ' },
            { id: 'register' as const, label: 'สมัครสมาชิก' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => {
                setMode(t.id);
                setError('');
              }}
              className={`flex-1 py-2.5 border-b-2 ${
                mode === t.id ? 'border-brand text-brand' : 'border-transparent text-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-2.5">
          {mode === 'register' && (
            <label className="block text-xs font-bold text-slate-700">
              ชื่อหรือชื่อร้าน
              <input value={name} onChange={e => setName(e.target.value)} required autoComplete="name" className={INPUT} />
            </label>
          )}
          <label className="block text-xs font-bold text-slate-700">
            อีเมล
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              className={INPUT}
            />
          </label>
          {mode === 'register' && (
            <fieldset className="text-xs font-bold text-slate-700">
              <legend>สมัครเป็น</legend>
              <div className="flex gap-4 mt-1">
                {[
                  { id: 'buyer' as const, label: 'ผู้ซื้อ' },
                  { id: 'seller' as const, label: 'ร้านค้า' },
                ].map(r => (
                  <label key={r.id} className="flex items-center gap-1.5">
                    <input type="radio" name="role" checked={newRole === r.id} onChange={() => setNewRole(r.id)} />
                    {r.label}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {error && (
            <p role="alert" className="text-xs text-rose-600">
              {error}
            </p>
          )}
          <button type="submit" className="w-full py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-extrabold">
            {mode === 'login' ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}
          </button>
        </form>

        <div className="pt-3 border-t border-slate-100">
          <p className="text-xs text-slate-500 text-center mb-2">โหมดทดสอบ: เข้าใช้ทันที</p>
          <div className="grid grid-cols-3 gap-2">
            {DEMO_ACCOUNTS.map(account => {
              const Icon = ICONS[account.role];
              return (
                <button
                  key={account.role}
                  onClick={() => login(account.role)}
                  className="flex flex-col items-center gap-1 p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-brand text-xs font-bold text-slate-700"
                >
                  <Icon className="w-5 h-5 text-brand" />
                  {account.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
