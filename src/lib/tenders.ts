export const PAYMENT_MODES = ['CASH', 'UPI', 'CARD', 'BANK', 'CHEQUE'] as const;
export type PaymentMode = (typeof PAYMENT_MODES)[number];

export interface Tender {
  mode: PaymentMode;
  amount: number;
  ref_no: string | null;
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Validate tender rows before they are committed with an invoice transaction. */
export function normalizeTenders(input: unknown, invoiceTotal: number): Tender[] {
  if (input === undefined || input === null) return [];
  if (!Array.isArray(input)) throw new Error('Payments must be a list');
  if (input.length > 5) throw new Error('An invoice can have at most five tender rows');

  const tenders = input.map((raw, index) => {
    if (!raw || typeof raw !== 'object') throw new Error(`Payment ${index + 1} is invalid`);
    const row = raw as Record<string, unknown>;
    const mode = String(row.mode || '').toUpperCase();
    if (!PAYMENT_MODES.includes(mode as PaymentMode)) {
      throw new Error(`Payment ${index + 1} has an unsupported method`);
    }
    const amount = Number(row.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error(`Payment ${index + 1} must be greater than zero`);
    }
    const ref = row.ref_no == null ? '' : String(row.ref_no).trim();
    if (ref.length > 100) throw new Error(`Payment ${index + 1} reference is too long`);
    return { mode: mode as PaymentMode, amount: round2(amount), ref_no: ref || null };
  });

  const paid = round2(tenders.reduce((sum, row) => sum + row.amount, 0));
  if (paid - round2(invoiceTotal) > 0.009) throw new Error('Payments exceed the invoice total');
  return tenders;
}

export function paidStatus(invoiceTotal: number, paid: number): 'SENT' | 'PARTIAL' | 'PAID' {
  const total = round2(invoiceTotal);
  const amount = round2(paid);
  if (amount > total + 0.009) throw new Error('Payments exceed the invoice total');
  if (amount >= total - 0.009) return 'PAID';
  return amount > 0 ? 'PARTIAL' : 'SENT';
}
