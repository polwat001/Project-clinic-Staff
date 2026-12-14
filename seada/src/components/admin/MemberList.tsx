'use client';

import { useApp } from '@/context/AppContext';
import { DEMO_ACCOUNTS } from '@/data/roles';

export default function MemberList() {
  const { members, banned, setBanned } = useApp();
  const registered = members();

  return (
    <div className="px-3">
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2">
        <h2 className="text-xs font-extrabold text-slate-900">สมาชิกที่สมัครในเครื่องนี้ ({registered.length})</h2>
        {registered.length === 0 && <p className="text-xs text-slate-500">ยังไม่มีผู้สมัครสมาชิก</p>}
        {registered.map(u => (
          <div key={u.email} className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200">
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-slate-900 truncate">{u.name}</span>
              <span className="block text-xs text-slate-500 truncate">{u.email}</span>
            </span>
            <span className="text-xs font-bold text-brand bg-sky-50 px-2 py-0.5 rounded shrink-0">
              {DEMO_ACCOUNTS.find(a => a.role === u.role)?.label}
            </span>
            <button
              onClick={() => setBanned(prev => (prev.includes(u.email!) ? prev.filter(e => e !== u.email) : [...prev, u.email!]))}
              className={`text-xs font-bold shrink-0 ${banned.includes(u.email!) ? 'text-emerald-700' : 'text-rose-600'}`}
            >
              {banned.includes(u.email!) ? 'ยกเลิกระงับ' : 'ระงับ'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
