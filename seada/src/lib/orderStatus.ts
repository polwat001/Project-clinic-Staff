import type { Order, OrderStatus } from '@/types';

export const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: 'รอชำระ',
  paid: 'ชำระแล้ว',
  packing: 'กำลังแพ็ก',
  shipped: 'จัดส่งแล้ว',
  ready: 'รอนัดรับ',
  done: 'สำเร็จ',
  cancelled: 'ยกเลิก',
};

export const nextStatus = (o: Order): OrderStatus | null =>
  ({ pending: 'paid', paid: 'packing', packing: o.pickup ? 'ready' : 'shipped', shipped: 'done', ready: 'done', done: null, cancelled: null } as const)[o.status];

export const CLAIM_LABEL = { open: 'รอแอดมินตัดสิน', refunded: 'คืนเงินแล้ว', rejected: 'ปฏิเสธการเคลม' };
