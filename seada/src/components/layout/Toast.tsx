'use client';

import { CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Toast() {
  const { toastMsg } = useApp();
  if (!toastMsg) return null;

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-md z-[60] bg-slate-900/95 text-white text-xs px-3.5 py-2.5 rounded-xl shadow-xl border border-sky-500/50 flex items-center gap-2 animate-bounce">
      <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
      <span className="font-medium leading-snug">{toastMsg}</span>
    </div>
  );
}
