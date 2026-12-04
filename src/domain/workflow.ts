import type { CollectionCase, SeedData } from './types'

const stamp = () => '2026-11-30 10:30'
function update(data: SeedData, id: string, transform: (item: CollectionCase) => CollectionCase) {
  return { ...data, cases: data.cases.map((item) => item.id === id ? transform(item) : item) }
}
export function assignCase(data: SeedData, id: string, aoId: string, actor = 'Supervisor Demo') { return update(data, id, (item) => ({ ...item, status: 'ditugaskan', assignedTo: aoId, history: [...item.history, { at: stamp(), actor, action: 'Kasus ditugaskan', detail: `Verifikasi selesai; dialihkan ke ${aoId}.` }] })) }
export function rejectCase(data: SeedData, id: string, reason: string, actor = 'Supervisor Demo') { return update(data, id, (item) => ({ ...item, status: 'ditolak', history: [...item.history, { at: stamp(), actor, action: 'Sinyal ditolak', detail: reason }] })) }
export function completeCase(data: SeedData, id: string, note: string, actor: string) { return update(data, id, (item) => ({ ...item, status: 'selesai', notes: [...item.notes, { id: `NOTE-${item.notes.length + 1}`, at: stamp(), actor, text: note }], history: [...item.history, { at: stamp(), actor, action: 'Tindak lanjut selesai', detail: note }] })) }
export function startCase(data: SeedData, id: string, actor: string) { return update(data, id, (item) => item.status === 'ditugaskan' ? { ...item, status: 'dalam_proses', history: [...item.history, { at: stamp(), actor, action: 'Tindak lanjut dimulai', detail: 'AO membuka dan mulai menindaklanjuti kasus.' }] } : item) }
