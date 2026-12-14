import type { Product } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    type: 'food',
    species: 'ปลากัด',
    equipCat: '',
    title: 'อาหารปลากัดสูตรเร่งสี & ฟอร์มหาง โปรตีน 48% เม็ดจิ๋วไม่ทำให้น้ำเสีย',
    price: 149,
    originalPrice: 199,
    sold: 'ขายแล้ว 2.4พัน',
    rating: '4.9',
    reviewCount: 418,
    shopId: 'shop-1',
    shopName: 'Siam Betta Royal Farm',
    marketLoc: 'จตุจักร โซน D ซอย 8 ล็อก 12',
    badge: 'อาหารตามพันธุ์',
    isLiveFish: false,
    image: '/images/fish-food-pellets.jpg',
    specs: 'เม็ดลอยขนาด S (0.5mm) • แอสต้าแซนธินธรรมชาติ',
    variants: ['กระปุก 50g (฿149)', 'กระปุก 120g (฿269)', 'ถุงเติม 250g (฿480)'],
    gallery: [
      { label: 'หน้ากระปุก', note: 'สูตรโปรตีน 48% เม็ดจิ๋วพิเศษสำหรับปลากัด', image: '/images/fish-food-pellets.jpg' },
      { label: 'ขนาดเม็ดจริง', note: 'เม็ดลอย 0.5mm ลอยบนผิวน้ำนาน ไม่จมทำให้น้ำเสีย', image: '/images/fish-food-pellets.jpg' },
      { label: 'ผลลัพธ์สีครีบ', note: 'สีแดง-ส้ม-ฟ้าสดขึ้นหลังป้อนต่อเนื่อง 14 วัน', image: '/images/betta-halfmoon.jpg' },
      { label: 'ตารางโภชนาการ', note: 'โปรตีน ≥48%, ไขมัน ≥7%, ไฟเบอร์ ≤3%, ความชื้น ≤10%', image: '/images/betta-plakat.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อาหารตามพันธุ์ปลา > ปลากัด (Betta)' },
      { k: 'ขนาดเม็ด', v: 'Micro S (0.5 mm) เม็ดลอยน้ำ' },
      { k: 'โปรตีนดิบ', v: '48% จากปลาป่นเกรดพรีเมียมและคริลล์' },
      { k: 'แหล่งส่ง', v: 'จตุจักร โซน D ซอย 8 ล็อก 12' }
    ],
    description:
      'สูตรอาหารที่พัฒนาโดยฟาร์มปลากัดมืออาชีพ เม็ดขนาดเล็กพอดีปากปลากัดทั้งปลากัดสวยงามและปลากัดป่า อุดมด้วยแอสต้าแซนธินจากธรรมชาติ ช่วยขับสีครีบและเกล็ดให้ชัดเจนโดยไม่ทำให้น้ำขุ่นหรือเกิดคราบมันบนผิวน้ำ วิธีใช้: ป้อนครั้งละ 3-5 เม็ด วันละ 2 ครั้ง กินหมดภายใน 3 นาที',
    reviews: [
      { user: 'k***_betta', rating: 5, variant: 'กระปุก 50g', date: '2 วันที่แล้ว', comment: 'เม็ดเล็กมาก ปลากัดฮาล์ฟมูนกินดีมาก น้ำไม่ขุ่นเลยครับ แพ็กกันกระแทกมาแน่นหนา', imgs: ['/images/fish-food-pellets.jpg', '/images/betta-halfmoon.jpg'] },
      { user: 'n***99', rating: 5, variant: 'กระปุก 120g', date: '5 วันที่แล้ว', comment: 'สีครีบแดงขึ้นชัดจริงครับ นัดรับที่ล็อกจตุจักรสะดวกมาก พี่เจ้าของร้านแนะนำดี', imgs: ['/images/betta-plakat.jpg'] },
      { user: 'p***ploy', rating: 4, variant: 'กระปุก 50g', date: '1 สัปดาห์ที่แล้ว', comment: 'ของแท้ตรงปก ส่งไวครับ อยากให้มีไซส์ใหญ่ขึ้นอีกนิด', imgs: [] }
    ]
  },
  {
    id: 'prod-2',
    type: 'equip',
    species: 'ทั้งหมด',
    equipCat: 'กรองน้ำ',
    title: 'กรองแขวนตู้ปลาเสียงเงียบพิเศษ พร้อมสกิมเมอร์ดูดฝ้าผิวน้ำ (สำหรับตู้ 14-24 นิ้ว)',
    price: 289,
    originalPrice: 390,
    sold: 'ขายแล้ว 1.8พัน',
    rating: '4.8',
    reviewCount: 309,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ส่งไว 24 ชม.',
    isLiveFish: false,
    image: '/images/aquarium-filter.jpg',
    specs: 'กำลังน้ำ 500L/ชม. • กินไฟเพียง 5W',
    variants: ['รุ่น 500L/ชม. (ตู้ 14-24")', 'รุ่น 800L/ชม. (ตู้ 24-36")'],
    gallery: [
      { label: 'ตัวเครื่องกรอง', note: 'ดีไซน์บางใส พร้อมวาล์วปรับแรงน้ำและท่อสกิมเมอร์', image: '/images/aquarium-filter.jpg' },
      { label: 'ระบบกรอง 3 ชั้น', note: 'ใยกรองหยาบ + คาร์บอน + ช่องใส่ไบโอริง/มีเดียเพิ่มได้', image: '/images/aquarium-tank.jpg' },
      { label: 'สกิมเมอร์ดูดฝ้า', note: 'ดูดฝ้าโปรตีนผิวน้ำอัตโนมัติ เพิ่มการแลกเปลี่ยนออกซิเจน', image: '/images/air-bubbles.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อุปกรณ์เลี้ยงปลา > ระบบกรองน้ำ' },
      { k: 'อัตราการไหล', v: '500 ลิตร / ชั่วโมง (ปรับระดับได้)' },
      { k: 'กำลังไฟ', v: '5 วัตต์ (220-240V / 50Hz)' },
      { k: 'การรับประกัน', v: 'รับประกันมอเตอร์ 6 เดือน' }
    ],
    description:
      'กรองแขวนขอบตู้รุ่นใหม่ที่ออกแบบใบพัดและแกนใบพัดให้ทำงานเงียบเป็นพิเศษ เหมาะสำหรับวางในห้องนอนหรือโต๊ะทำงาน มาพร้อมสกิมเมอร์ดูดฝ้าผิวน้ำช่วยให้น้ำใสสะอาดและเพิ่มออกซิเจนในตู้ปลาสวยงามและตู้ไม้น้ำขนาดเล็กถึงกลาง',
    reviews: [
      { user: 't***tank', rating: 5, variant: 'รุ่น 500L/ชม.', date: '3 วันที่แล้ว', comment: 'เงียบสมคำเคลมจริงๆ ครับ วางข้างเตียงนอนไม่รบกวนเลย ดูดฝ้าน้ำได้เกลี้ยง', imgs: ['/images/aquarium-filter.jpg', '/images/air-bubbles.jpg'] },
      { user: 'a***aqua', rating: 5, variant: 'รุ่น 800L/ชม.', date: '6 วันที่แล้ว', comment: 'ประกอบง่าย น้ำแรงกำลังดี มีช่องใส่มีเดียเพิ่มได้ด้วย', imgs: ['/images/aquarium-filter.jpg'] }
    ]
  },
  {
    id: 'prod-3',
    type: 'fish',
    species: 'ปลาหางนกยูง',
    equipCat: '',
    title: 'ปลาหางนกยูง ฟูลเรด (Full Red Albino) ตาแดงแท้ คู่ผู้-เมีย สายพันธุ์นิ่ง',
    price: 350,
    originalPrice: 450,
    sold: 'ขายแล้ว 640 คู่',
    rating: '5.0',
    reviewCount: 184,
    shopId: 'shop-3',
    shopName: 'สยามโกลด์ฟิช ฟาร์ม',
    marketLoc: 'ตลาดนัดธนบุรี โซนสัตว์เลี้ยง ซอย 4 ล็อก 21',
    badge: 'ส่งปลาเป็น DOA 100%',
    isLiveFish: true,
    image: '/images/guppy-red.jpg',
    specs: 'อายุ 3.5 เดือน • แพ็กอัดออกซิเจน 2 ชั้น',
    variants: ['1 คู่ (ผู้ 1 + เมีย 1)', 'ชุด 3 คู่ (ผู้ 3 + เมีย 3)', 'นัดรับหน้าร้านธนบุรี (฿0 ค่าส่ง)'],
    gallery: [
      { label: 'คู่ผู้-เมียจริง', note: 'ตัวผู้สีแดงสดทั้งตัว ครีบหางแผ่สวย ตัวเมียท้องพร้อมให้ลูก', image: '/images/guppy-red.jpg' },
      { label: 'การแพ็กส่งปลา', note: 'งดอาหาร 24 ชม. แพ็กถุงซ้อน 2 ชั้น อัดออกซิเจนบริสุทธิ์ + กล่องโฟม', image: '/images/air-bubbles.jpg' },
      { label: 'กติกาเคลม DOA', note: 'ถ่ายคลิปต่อเนื่องตั้งแต่ยังไม่เปิดกล่อง เคลมเต็มจำนวนภายใน 2 ชม.', image: '/images/aquarium-tank.jpg' }
    ],
    specTable: [
      { k: 'สายพันธุ์', v: 'ปลาหางนกยูง ฟูลเรด เผือก (Full Red Albino)' },
      { k: 'อายุ / ขนาด', v: '3.5 เดือน • ขนาดประมาณ 3.5–4.5 ซม.' },
      { k: 'ค่าน้ำที่เหมาะสม', v: 'อุณหภูมิ 25–28°C • pH 6.8–7.5' },
      { k: 'การรับประกัน', v: 'ประกันปลาตายระหว่างส่ง (DOA) 100% เมื่อมีคลิปเปิดกล่อง' }
    ],
    description:
      'ปลาหางนกยูงฟูลเรดสายเลือดนิ่ง คัดเกรดจากบ่อเพาะพันธุ์ สีแดงเข้มสม่ำเสมอทั้งตัวผู้และตัวเมีย กินเก่ง ว่ายน้ำแข็งแรง ก่อนจัดส่งทางฟาร์มจะงดอาหารปลา 24 ชั่วโมงเพื่อรักษาคุณภาพน้ำในถุง และแพ็กใส่กล่องโฟมอย่างปลอดภัย กรุณาถ่ายวิดีโอต่อเนื่องตั้งแต่เริ่มเปิดกล่องเพื่อใช้เป็นหลักฐานเคลมกรณีปลาตายระหว่างเดินทาง',
    reviews: [
      { user: 'm***guppy', rating: 5, variant: 'ชุด 3 คู่', date: '1 วันที่แล้ว', comment: 'ถึงมือแบบคึกทุกตัวเลยครับ สีแดงสดมาก แพ็กถุงหนาอัดลมมาดีมากครับ', imgs: ['/images/guppy-red.jpg'] },
      { user: 's***shop', rating: 5, variant: '1 คู่', date: '4 วันที่แล้ว', comment: 'ปลาแข็งแรง ทรงหางสวย ไม่มีตำหนิ แนะนำร้านนี้เลยครับ', imgs: ['/images/guppy-red.jpg'] }
    ]
  },
  {
    id: 'prod-4',
    type: 'food',
    species: 'ปลาทอง',
    equipCat: '',
    title: 'อาหารปลาทองสูตรเร่งวุ้น & ป้องกันหงายท้อง เม็ดจมย่อยง่าย โปรตีน 45%',
    price: 220,
    originalPrice: 280,
    sold: 'ขายแล้ว 3.1พัน',
    rating: '4.9',
    reviewCount: 527,
    shopId: 'shop-3',
    shopName: 'สยามโกลด์ฟิช ฟาร์ม',
    marketLoc: 'ตลาดนัดธนบุรี โซนสัตว์เลี้ยง ซอย 4 ล็อก 21',
    badge: 'อาหารตามพันธุ์',
    isLiveFish: false,
    image: '/images/oranda-pond.jpg',
    specs: 'เม็ดจมขนาด M • ผสมจมูกข้าวสาลีและสาหร่ายสไปรูลิน่า',
    variants: ['ถุง 200g (฿220)', 'ถุง 500g (฿460)'],
    gallery: [
      { label: 'บรรจุภัณฑ์', note: 'ถุงซิปล็อกกันความชื้น รักษาคุณภาพอาหาร', image: '/images/fish-food-pellets.jpg' },
      { label: 'เม็ดจมย่อยง่าย', note: 'ลดการกลืนอากาศบนผิวน้ำ สาเหตุหลักของอาการหงายท้องในปลาทอง', image: '/images/oranda-goldfish.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อาหารตามพันธุ์ปลา > ปลาทอง (Goldfish)' },
      { k: 'ประเภทเม็ด', v: 'เม็ดจมช้า ขนาด M เหมาะกับปลาทอง 2.5 นิ้วขึ้นไป' },
      { k: 'โปรตีนดิบ', v: '45% ผสมสาหร่ายสไปรูลิน่าและโพรไบโอติก' },
      { k: 'แหล่งส่ง', v: 'ตลาดนัดธนบุรี โซนสัตว์เลี้ยง ซอย 4 ล็อก 21' }
    ],
    description:
      'ออกแบบมาเพื่อปลาทองสายพันธุ์หัวสิงห์ ออรันดา และรันชูโดยเฉพาะ เม็ดอาหารจมช้าช่วยลดการฮุบอากาศที่ผิวน้ำ พร้อมโพรไบโอติกช่วยระบบย่อยอาหารและขับถ่าย ลดอาการท้องอืดหรือเสียการทรงตัว',
    reviews: [
      { user: 'g***gold', rating: 5, variant: 'ถุง 500g', date: '2 วันที่แล้ว', comment: 'ปลาทองออรันดาที่บ้านกินดีมากครับ ขับถ่ายเป็นก้อนสวย น้ำใสขึ้น', imgs: ['/images/oranda-goldfish.jpg'] }
    ]
  },
  {
    id: 'prod-5',
    type: 'equip',
    species: 'ทั้งหมด',
    equipCat: 'ชุดตรวจน้ำ',
    title: 'ชุดตรวจคุณภาพน้ำ 6-in-1 (วัดค่า pH, แอมโมเนีย, ไนไตรท์, ไนเตรท, คลอรีน)',
    price: 320,
    originalPrice: 420,
    sold: 'ขายแล้ว 950',
    rating: '4.9',
    reviewCount: 142,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ของต้องมี',
    isLiveFish: false,
    image: '/images/water-test.jpg',
    specs: 'ตรวจได้ 50 ครั้ง • รู้ผลแม่นยำใน 60 วินาที',
    variants: ['ชุด 50 แผ่น (฿320)', 'ชุด 100 แผ่น (฿540)'],
    gallery: [
      { label: 'ชุดทดสอบครบ 6 ค่า', note: 'เทียบสีกับชาร์ตข้างขวดได้ทันที ใช้งานง่ายมือใหม่ก็ทำได้', image: '/images/water-test.jpg' },
      { label: 'ชาร์ตเทียบค่ามาตรฐาน', note: 'บอกช่วงปลอดภัยของน้ำสำหรับปลาสวยงามและไม้น้ำชัดเจน', image: '/images/aquarium-tank.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อุปกรณ์เลี้ยงปลา > ชุดตรวจคุณภาพน้ำ' },
      { k: 'ค่าที่ตรวจวัดได้', v: 'pH, NO2 (ไนไตรท์), NO3 (ไนเตรท), NH3/NH4, GH, KH' },
      { k: 'จำนวนครั้ง', v: '50 ครั้ง / ชุด' }
    ],
    description:
      'เครื่องมือสำคัญสำหรับผู้เลี้ยงปลาสวยงามเพื่อเช็กสมดุลน้ำก่อนลงปลาใหม่หรือเมื่อปลาแสดงอาการซึมผิดปกติ ช่วยให้ตรวจพบค่าไนไตรท์หรือความเป็นกรด-ด่างที่เปลี่ยนไปได้ทันท่วงที',
    reviews: [
      { user: 'w***water', rating: 5, variant: 'ชุด 50 แผ่น', date: '4 วันที่แล้ว', comment: 'อ่านสีง่าย ชัดเจน ใช้เช็กน้ำตู้ปลาคาร์ฟและปลากัดประจำครับ', imgs: ['/images/water-test.jpg'] }
    ]
  },
  {
    id: 'prod-6',
    type: 'equip',
    species: 'ทั้งหมด',
    equipCat: 'ปั๊มลม',
    title: 'ปั๊มลมสำรองไฟอัตโนมัติ AC/DC 2 ทาง (ไฟดับทำงานต่อได้นาน 18 ชม.)',
    price: 490,
    originalPrice: 650,
    sold: 'ขายแล้ว 1.2พัน',
    rating: '4.9',
    reviewCount: 215,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ขายดีอันดับ 1',
    isLiveFish: false,
    image: '/images/aquarium-airpump.jpg',
    specs: 'แถมสายออกซิเจน + หัวทรายละเอียด 2 ชุด',
    variants: ['2 ทาง AC/DC (฿490)', '4 ทาง AC/DC (฿790)'],
    gallery: [
      { label: 'ตัวเครื่อง AC/DC', note: 'เสียบปลั๊กไฟบ้านปกติ เมื่อไฟดับสลับใช้แบตเตอรี่อัตโนมัติ', image: '/images/aquarium-airpump.jpg' },
      { label: 'อุปกรณ์แถมในกล่อง', note: 'สายลม 4 เมตร + หัวทรายเซรามิก 2 ลูก', image: '/images/air-bubbles.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อุปกรณ์เลี้ยงปลา > ระบบเติมอากาศ (ปั๊มลม)' },
      { k: 'ระบบสำรองไฟ', v: 'แบตเตอรี่ลิเธียมในตัว ทำงานต่อเนื่องสูงสุด 18 ชม.' },
      { k: 'หัวจ่ายลม', v: '2 ช่องทาง แรงลมสม่ำเสมอ' }
    ],
    description:
      'อุ่นใจทุกครั้งเมื่อเกิดไฟดับหรือขนย้ายปลา ปั๊มลมสำรองไฟอัตโนมัติจะเปลี่ยนมาใช้พลังงานแบตเตอรี่ทันทีโดยไม่ต้องกดสวิตช์ ช่วยรักษาออกซิเจนในตู้ปลาหรือถังพักปลาไม่ให้ขาดช่วง',
    reviews: [
      { user: 'k***koi', rating: 5, variant: '2 ทาง AC/DC', date: '3 วันที่แล้ว', comment: 'ซื้อติดบ้านไว้ตลอดครับ ช่วงหน้าฝนไฟตกบ่อยช่วยชีวิตปลาไว้ได้หลายรอบ', imgs: ['/images/aquarium-airpump.jpg'] }
    ]
  },
  {
    id: 'prod-7',
    type: 'equip',
    species: 'ทั้งหมด',
    equipCat: 'ฮีตเตอร์',
    title: 'ฮีตเตอร์ดิจิทัลควบคุมอุณหภูมิน้ำอัตโนมัติ 100W พร้อมปลอกกันปลาลวก',
    price: 259,
    originalPrice: 340,
    sold: 'ขายแล้ว 810',
    rating: '4.8',
    reviewCount: 119,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'รับประกัน 1 ปี',
    isLiveFish: false,
    image: '/images/aquarium-heater.jpg',
    specs: 'ปรับอุณหภูมิ 20-34°C • เหมาะกับตู้ 24-30 นิ้ว',
    variants: ['100W (ตู้ 24-30")', '200W (ตู้ 36-48")'],
    gallery: [
      { label: 'คอนโทรลเลอร์ดิจิทัล', note: 'แสดงอุณหภูมิน้ำจริงและค่าที่ตั้งไว้ชัดเจน', image: '/images/aquarium-heater.jpg' },
      { label: 'ปลอกป้องกันความร้อน', note: 'ลดความเสี่ยงปลาว่ายชนตัวทำความร้อนโดยตรง', image: '/images/aquarium-planted.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อุปกรณ์เลี้ยงปลา > ระบบควบคุมอุณหภูมิ' },
      { k: 'ช่วงอุณหภูมิ', v: '20°C – 34°C (ความละเอียด ±0.5°C)' },
      { k: 'กำลังไฟ', v: '100 วัตต์' }
    ],
    description:
      'ช่วยรักษาระดับอุณหภูมิน้ำให้คงที่ในช่วงอากาศแปรปรวนหรือหน้าหนาว เหมาะสำหรับปลากัด ปลาหมอสี และปลาเขตร้อน มีระบบตัดไฟเมื่อพ้นน้ำและปลอกหุ้มป้องกันปลาสัมผัสความร้อนโดยตรง',
    reviews: [
      { user: 'b***betta', rating: 5, variant: '100W (ตู้ 24-30")', date: '1 สัปดาห์ที่แล้ว', comment: 'ตั้งง่าย อุณหภูมิไม่สวิง ปลากัดคึกดีครับ', imgs: ['/images/aquarium-heater.jpg'] }
    ]
  },
  {
    id: 'prod-8',
    type: 'food',
    species: 'ปลาคาร์ฟ',
    equipCat: '',
    title: 'อาหารปลาคาร์ฟเกรดพรีเมียม สูตรเร่งโต & ผิวขาวใส ถุงใหญ่ 2 กก.',
    price: 450,
    originalPrice: 550,
    sold: 'ขายแล้ว 1.5พัน',
    rating: '4.9',
    reviewCount: 276,
    shopId: 'shop-2',
    shopName: 'Koi Paradise บ้านโป่ง',
    marketLoc: 'ตลาดปลาบ้านโป่ง โซน A อาคาร 1 ล็อก 04–06',
    badge: 'อาหารตามพันธุ์',
    isLiveFish: false,
    image: '/images/koi-food.jpg',
    specs: 'เม็ดลอยขนาด L (5mm) • ไม่ทำให้น้ำขุ่น',
    variants: ['ถุง 2 กก. (฿450)', 'ถุง 5 กก. (฿990)'],
    gallery: [
      { label: 'ถุงใหญ่คุ้มค่า', note: 'บรรจุ 2 กก. เหมาะสำหรับบ่อปลาคาร์ฟขนาดกลาง-ใหญ่', image: '/images/koi-food.jpg' },
      { label: 'เม็ดลอยขนาด 5mm', note: 'ลอยน้ำชัดเจน สังเกตพฤติกรรมการกินของปลาคาร์ฟได้ง่าย', image: '/images/koi-kohaku-2.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อาหารตามพันธุ์ปลา > ปลาคาร์ฟ (Koi)' },
      { k: 'ขนาดเม็ด', v: 'L (5 mm) ชนิดลอยน้ำ' },
      { k: 'น้ำหนักสุทธิ', v: '2 กิโลกรัม' }
    ],
    description:
      'อาหารปลาคาร์ฟสูตรสมดุลจากฟาร์มบ้านโป่ง ช่วยส่งเสริมการเจริญเติบโตของโครงสร้างลำตัวและรักษาความขาวสะอาดของผิว (Shiroji) โดยไม่ทำให้สีแดงซีดหรือน้ำในบ่อขุ่นเร็ว',
    reviews: [
      { user: 'k***koi2', rating: 5, variant: 'ถุง 2 กก.', date: '3 วันที่แล้ว', comment: 'ปลาคาร์ฟที่บ่อแย่งกินกันสนุกเลยครับ เม็ดไม่แตกง่าย', imgs: ['/images/koi-food.jpg'] }
    ]
  },
  {
    id: 'prod-9',
    type: 'equip',
    species: 'ทั้งหมด',
    equipCat: 'ตู้ปลา/โหล',
    title: 'ตู้ปลาไร้ขอบกระจกใสพิเศษ (Ultra Clear) ขนาด 24x12x14 นิ้ว หนา 6mm',
    price: 890,
    originalPrice: 1190,
    sold: 'ขายแล้ว 430',
    rating: '4.9',
    reviewCount: 98,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'นัดรับหน้าร้าน ฿0',
    isLiveFish: false,
    image: '/images/aquarium-tank.jpg',
    specs: 'แถมแผ่นโฟมรองตู้ • ส่งด่วนรับประกันแตก',
    variants: ['ตู้เปล่า 24" (฿890)', 'ตู้ 24" + โฟมรองตู้ (฿940)', 'นัดรับหน้าร้านจตุจักร (฿0 ค่าส่ง)'],
    gallery: [
      { label: 'กระจกใสพิเศษไร้ขอบ', note: 'ซิลิโคนใสเก็บงานเรียบร้อย มุมมองคมชัดไม่ติดสีเขียว', image: '/images/aquarium-tank.jpg' },
      { label: 'แผ่นโฟมรองตู้', note: 'ช่วยรองรับแรงกดและปรับระดับผิวสัมผัสใต้ตู้', image: '/images/aquarium-planted.jpg' }
    ],
    specTable: [
      { k: 'หมวดหมู่', v: 'อุปกรณ์เลี้ยงปลา > ตู้ปลาและโหลเลี้ยง' },
      { k: 'ขนาด (กxยxส)', v: '24 x 12 x 14 นิ้ว (ความจุประมาณ 65 ลิตร)' },
      { k: 'ความหนากระจก', v: '6 mm กระจกใสพิเศษ' }
    ],
    description:
      'ตู้กระจกไร้ขอบงานประณีต ขัดลบคมขอบกระจกปลอดภัยต่อผู้ใช้งาน เหมาะสำหรับจัดตู้ปลาสวยงาม ตู้ไม้น้ำ หรือตู้พักปลา สามารถเลือกนัดรับที่ร้านจตุจักรหรือจัดส่งแบบแพ็กป้องกันแรงกระแทก',
    reviews: [
      { user: 'd***design', rating: 5, variant: 'นัดรับหน้าร้านจตุจักร', date: '5 วันที่แล้ว', comment: 'ซิลิโคนเนียนมากครับ นัดรับที่จตุจักรซอย 3 สะดวกสุดๆ', imgs: ['/images/aquarium-tank.jpg'] }
    ]
  },
  {
    id: 'med-1',
    type: 'med',
    species: 'ทั้งหมด',
    equipCat: '',
    title: 'ยาแก้จุดขาว มาลาไคท์กรีน+ฟอร์มาลิน 120 มล.',
    price: 160,
    originalPrice: 200,
    sold: 'สินค้าใหม่',
    rating: '-',
    reviewCount: 0,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ยาและเวชภัณฑ์',
    isLiveFish: false,
    image: '/images/medicine.svg',
    specs: 'ใช้ตามฉลาก • งดใช้กับตู้ที่มีกุ้งหรือหอย'
  },
  {
    id: 'med-2',
    type: 'med',
    species: 'ทั้งหมด',
    equipCat: '',
    title: 'ยาเหลือง อะคริฟลาวีน 60 มล.',
    price: 90,
    originalPrice: 115,
    sold: 'สินค้าใหม่',
    rating: '-',
    reviewCount: 0,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ยาและเวชภัณฑ์',
    isLiveFish: false,
    image: '/images/med-acriflavine.jpg',
    specs: 'แช่ในตู้พยาบาล ฆ่าเชื้อภายนอก'
  },
  {
    id: 'med-3',
    type: 'med',
    species: 'ทั้งหมด',
    equipCat: '',
    title: 'เมทิลีนบลู 1% 60 มล.',
    price: 85,
    originalPrice: 105,
    sold: 'สินค้าใหม่',
    rating: '-',
    reviewCount: 0,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ยาและเวชภัณฑ์',
    isLiveFish: false,
    image: '/images/med-methylene-blue.jpg',
    specs: 'ป้องกันเชื้อราในไข่ปลาและแผลภายนอก'
  },
  {
    id: 'med-4',
    type: 'med',
    species: 'ทั้งหมด',
    equipCat: '',
    title: 'ยากำจัดหนอนสมอและเห็บปลา 10 ก.',
    price: 120,
    originalPrice: 150,
    sold: 'สินค้าใหม่',
    rating: '-',
    reviewCount: 0,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ยาและเวชภัณฑ์',
    isLiveFish: false,
    image: '/images/medicine.svg',
    specs: 'ใช้ซ้ำตามรอบที่ระบุบนฉลาก'
  },
  {
    id: 'med-5',
    type: 'med',
    species: 'ทั้งหมด',
    equipCat: '',
    title: 'ดีเกลือ (เอปซอมซอลต์) 500 ก.',
    price: 75,
    originalPrice: 95,
    sold: 'สินค้าใหม่',
    rating: '-',
    reviewCount: 0,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ยาและเวชภัณฑ์',
    isLiveFish: false,
    image: '/images/med-epsom.jpg',
    specs: 'ช่วยลดบวมน้ำและท้องอืด ละลายน้ำก่อนใช้'
  },
  {
    id: 'med-6',
    type: 'med',
    species: 'ทั้งหมด',
    equipCat: '',
    title: 'เกลือสำหรับเลี้ยงปลา ไม่ผสมไอโอดีน 1 กก.',
    price: 45,
    originalPrice: 55,
    sold: 'สินค้าใหม่',
    rating: '-',
    reviewCount: 0,
    shopId: 'shop-4',
    shopName: 'AquaGear Pro อุปกรณ์ครบวงจร',
    marketLoc: 'จตุจักร โซน B ซอย 3 ล็อก 08–10',
    badge: 'ยาและเวชภัณฑ์',
    isLiveFish: false,
    image: '/images/med-salt.jpg',
    specs: 'ช่วยลดความเครียดและปรสิตบางชนิด'
  }
];
