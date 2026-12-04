import { buildCaseId, evaluateFinancing } from '../domain/ruleEngine'
import type { CollectionCase, Financing, Member, SeedData } from '../domain/types'

const branches = ['JKT-01', 'BDG-01', 'SBY-01']
const aliases = ['A-101', 'A-102', 'A-103', 'A-104', 'A-105', 'A-106', 'A-107', 'A-108', 'A-109', 'A-110', 'B-201', 'B-202', 'B-203', 'B-204', 'B-205', 'B-206', 'B-207', 'B-208', 'C-301', 'C-302', 'C-303', 'C-304', 'C-305', 'C-306']
const dates = ['2026-08-10', '2026-09-10', '2026-10-10', '2026-11-10', '2026-12-10']

function installment(dueDate: string, kind: number, amount: number) {
  if (kind === 0) return { dueDate, paidDate: dueDate, dueAmount: amount, paidAmount: amount }
  if (kind === 1) return { dueDate, paidDate: `${dueDate.slice(0, 8)}18`, dueAmount: amount, paidAmount: amount }
  if (kind === 2) return { dueDate, paidDate: `${dueDate.slice(0, 8)}15`, dueAmount: amount, paidAmount: Math.round(amount * .55) }
  return { dueDate, paidDate: null, dueAmount: amount, paidAmount: 0 }
}

export function createSeed(): SeedData {
  const members: Member[] = aliases.map((alias, index) => ({ id: `MEM-${String(index + 1).padStart(3, '0')}`, alias, branchId: branches[Math.floor(index / 8)], aoId: index < 12 ? 'AO-RINA' : 'AO-BIMA' }))
  const financings: Financing[] = members.map((member, index) => {
    const amount = 750000 + (index % 5) * 250000
    const patterns = index === 1 ? [0, 1, 2, 1, 0] : index % 6 === 0 ? [0, 1, 1, 0, 0] : index % 8 === 0 ? [0, 0, 2, 0, 0] : [0, 0, 0, 0, 0]
    return { id: `FIN-${String(index + 1).padStart(3, '0')}`, memberId: member.id, outstanding: 12000000 + index * 850000, installments: dates.map((date, n) => installment(date, patterns[n], amount)) }
  })
  const cases: CollectionCase[] = financings.map((financing) => {
    const rule = evaluateFinancing(financing)
    if (!rule.priority) return null
    const member = members.find((m) => m.id === financing.memberId)!
    return { id: buildCaseId(financing.id), financingId: financing.id, signals: rule.signals, priority: rule.priority, status: 'perlu_tinjau', assignedTo: null, notes: [], history: [{ at: '2026-11-30 08:00', actor: 'Sistem', action: 'Sinyal terdeteksi', detail: `Evaluasi rutin untuk ${member.alias}; menunggu verifikasi supervisor.` }] }
  }).filter(Boolean) as CollectionCase[]
  return { members, financings, cases }
}
