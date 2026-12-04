import { createSeed } from './seed'
import type { SeedData } from '../domain/types'

const KEY = 'SIBMT-action-center-v1'
export interface CaseRepository { load(): SeedData; save(data: SeedData): void; reset(): SeedData }
export const localRepository: CaseRepository = {
  load() { const saved = localStorage.getItem(KEY); return saved ? JSON.parse(saved) as SeedData : createSeed() },
  save(data) { localStorage.setItem(KEY, JSON.stringify(data)) },
  reset() { const seed = createSeed(); localStorage.setItem(KEY, JSON.stringify(seed)); return seed },
}
