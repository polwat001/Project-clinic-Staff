import CREDITS from '@/data/imageCredits.json';

export default function CreditsPage() {
  return (
    <div className="p-3 space-y-3">
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2.5">
        <h1 className="text-sm font-extrabold text-slate-900">เครดิตภาพ</h1>
        <p className="text-xs text-slate-500">ภาพจาก Wikimedia Commons ปรับขนาดสำหรับแสดงผล</p>
        <ul className="space-y-2">
          {CREDITS.map(c => (
            <li key={c.file} className="text-xs text-slate-600 border-t border-slate-100 pt-2 break-words">
              <a href={c.source} target="_blank" rel="noreferrer" className="font-bold text-brand underline">
                {c.title}
              </a>
              <span className="block">
                โดย {c.author || 'ไม่ระบุผู้สร้าง'} •{' '}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline">
                    {c.license}
                  </a>
                ) : (
                  c.license
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
