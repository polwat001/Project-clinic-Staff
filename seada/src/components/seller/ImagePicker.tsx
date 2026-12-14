'use client';

import { fileToDataUrl } from '@/lib/image';

export default function ImagePicker({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  return (
    <label className="flex items-center gap-3 text-xs font-bold text-slate-700">
      {value ? (
        <img src={value} alt="รูปที่เลือก" className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0" />
      ) : (
        <span className="w-16 h-16 rounded-xl border border-dashed border-slate-300 shrink-0" />
      )}
      <span className="min-w-0">
        รูปภาพ
        <input
          type="file"
          accept="image/*"
          className="block mt-1 text-xs font-normal w-full"
          onChange={async e => {
            const file = e.target.files?.[0];
            if (file) onChange(await fileToDataUrl(file));
          }}
        />
      </span>
    </label>
  );
}
