import type { Financing, Priority, Signal } from './types'

export const DEMO_DATE = '2026-11-30'
const rupiah = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

export function evaluateFinancing(financing: Financing): { signals: Signal[]; priority: Priority | null } {
  const due = financing.installments.filter((item) => item.dueDate <= DEMO_DATE).slice(-3)
  const late = due.filter((item) => !item.paidDate || item.paidDate > item.dueDate || item.paidAmount < item.dueAmount)
  const partial = due.filter((item) => item.paidAmount > 0 && item.paidAmount < item.dueAmount)
  const signals: Signal[] = []
  if (late.length >= 2) signals.push({ type: 'keterlambatan', title: `${late.length} pembayaran melewati jatuh tempo`, evidence: late.map((x) => `${x.dueDate}: ${rupiah(x.paidAmount)} dari ${rupiah(x.dueAmount)}${x.paidDate ? ` • dibayar ${x.paidDate}` : ' • belum dilunasi'}`) })
  if (partial.length) signals.push({ type: 'pembayaran_sebagian', title: `${partial.length} pembayaran belum penuh`, evidence: partial.map((x) => `${x.dueDate}: ${rupiah(x.paidAmount)} dari ${rupiah(x.dueAmount)}`) })
  return { signals, priority: signals.length === 2 ? 'tinggi' : signals.length ? 'sedang' : null }
}

export function buildCaseId(financingId: string) { return `CASE-${financingId.replace('FIN-', '')}` }
