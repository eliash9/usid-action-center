import assert from 'node:assert/strict'
import { buildCaseId, evaluateFinancing } from './ruleEngine'
import { createSeed } from '../data/seed'
import { assignCase, completeCase } from './workflow'

const f = (payments: Array<[string | null, number]>) => ({ id: 'FIN-TEST', memberId: 'MEM-TEST', outstanding: 1, installments: payments.map(([paidDate, paidAmount], i) => ({ dueDate: ['2026-08-10', '2026-09-10', '2026-10-10'][i], paidDate, dueAmount: 100, paidAmount })) })
assert.equal(evaluateFinancing(f([['2026-08-10', 100], ['2026-09-10', 100], ['2026-10-10', 100]])).priority, null)
assert.equal(evaluateFinancing(f([['2026-08-18', 100], ['2026-09-18', 100], ['2026-10-10', 100]])).priority, 'sedang')
assert.equal(evaluateFinancing(f([['2026-08-10', 50], ['2026-09-10', 100], ['2026-10-10', 100]])).priority, 'sedang')
assert.equal(evaluateFinancing({ ...f([['2026-08-10', 100], ['2026-09-10', 100], ['2026-10-10', 100]]), installments: [{ dueDate: '2026-12-10', paidDate: null, dueAmount: 100, paidAmount: 0 }] }).priority, null)
const seed = createSeed(); const a102 = seed.cases.find((item) => item.id === 'CASE-002')!; assert.equal(a102.priority, 'tinggi'); assert.equal(createSeed().cases.filter((x) => x.id === buildCaseId('FIN-002')).length, 1)
const assigned = assignCase(seed, a102.id, 'AO-RINA'); assert.equal(assigned.cases.find((x) => x.id === a102.id)?.status, 'ditugaskan'); assert.equal(completeCase(assigned, a102.id, 'Selesai simulasi', 'AO-RINA').cases.find((x) => x.id === a102.id)?.status, 'selesai')
console.log('Rule engine & workflow tests: passed')
