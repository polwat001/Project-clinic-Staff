// พิกัดศูนย์กลางตลาดเป็นค่าประมาณสำหรับต้นแบบ ของจริงควรให้แอดมินกำหนดขอบเขต
export const ZONES = [
  { market: 'ตลาดนัดจตุจักร', key: 'จตุจักร', lat: 13.7999, lng: 100.551, radiusKm: 1.5, map: { top: '35%', left: '30%' } },
  { market: 'ตลาดนัดธนบุรี', key: 'ธนบุรี', lat: 13.751, lng: 100.355, radiusKm: 1.5, map: { top: '48%', left: '68%' } },
  { market: 'ตลาดปลาบ้านโป่ง', key: 'บ้านโป่ง', lat: 13.815, lng: 99.877, radiusKm: 3, map: { top: '62%', left: '28%' } },
];

const distanceKm = (aLat: number, aLng: number, bLat: number, bLng: number) => {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((bLat - aLat) * rad) / 2) ** 2 +
    Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(((bLng - aLng) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

export const zoneFor = <Z extends { lat: number; lng: number; radiusKm: number }>(lat: number, lng: number, zones: Z[]) =>
  zones.find(z => distanceKm(lat, lng, z.lat, z.lng) <= z.radiusKm);
