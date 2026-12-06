export const ORDER_STATUSES = [
  'UNPAID_DP',
  'QUEUED',
  'PROGRESS_1',
  'REVISION_1',
  'PROGRESS_2',
  'PROGRESS_3',
  'COMPLETED',
  'HANDOVER',
  'CANCELLED',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type PaymentStatus = 'UNPAID' | 'DP_VERIFIED' | 'PAID_FULL';

const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  UNPAID_DP: ['QUEUED', 'CANCELLED'],
  QUEUED: ['PROGRESS_1', 'CANCELLED'],
  PROGRESS_1: ['REVISION_1', 'PROGRESS_2'],
  REVISION_1: ['PROGRESS_2'],
  PROGRESS_2: ['PROGRESS_3'],
  PROGRESS_3: ['COMPLETED'],
  COMPLETED: ['HANDOVER'],
  HANDOVER: [],
  CANCELLED: [],
};

export function canTransitionOrderStatus(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
  paymentStatus: PaymentStatus
): { allowed: boolean; reason?: string } {
  const validTargets = ALLOWED_TRANSITIONS[currentStatus];

  if (!validTargets.includes(nextStatus)) {
    return {
      allowed: false,
      reason: `Transisi status tidak valid dari ${currentStatus} ke ${nextStatus}`,
    };
  }

  if (nextStatus === 'QUEUED' && paymentStatus === 'UNPAID') {
    return {
      allowed: false,
      reason: 'Pembayaran awal (DP atau Lunas) wajib terverifikasi sebelum masuk antrean',
    };
  }

  if (nextStatus === 'HANDOVER' && paymentStatus !== 'PAID_FULL') {
    return {
      allowed: false,
      reason: 'Pelunasan penuh (PAID_FULL) wajib diselesaikan sebelum serah terima karya',
    };
  }

  return { allowed: true };
}
