'use client';

import { useEffect, useRef, useState } from 'react';

// state ที่จำไว้ใน localStorage และซิงก์ข้ามแท็บ (ข้อมูลจำลองแทนฐานข้อมูล)
export function usePersistentState<T>(key: string, seed: () => T) {
  const [value, setValue] = useState<T>(seed);
  const latest = useRef(value);

  const read = (): T | null => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? 'null');
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const load = () => {
      const stored = read();
      if (stored === null) localStorage.setItem(key, JSON.stringify(latest.current));
      else setValue((latest.current = stored));
    };
    load();
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      // แท็บอื่นกดรีเซ็ต: กลับไปค่าเริ่มต้น ห้ามเขียนข้อมูลเก่าทับ
      if (e.newValue === null) setValue((latest.current = seed()));
      else load();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  // คืน false เมื่อบันทึกไม่ได้ (พื้นที่เบราว์เซอร์เต็ม)
  const update = (fn: (prev: T) => T) => {
    const next = fn(read() ?? latest.current);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      return false;
    }
    setValue((latest.current = next));
    return true;
  };

  return [value, update] as const;
}
