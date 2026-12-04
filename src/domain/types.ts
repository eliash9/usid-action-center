export type CaseStatus = 'perlu_tinjau' | 'ditugaskan' | 'dalam_proses' | 'selesai' | 'ditolak'
export type Priority = 'tinggi' | 'sedang'

export interface Installment { dueDate: string; paidDate: string | null; dueAmount: number; paidAmount: number }
export interface Member { id: string; alias: string; branchId: string; aoId: string }
export interface Financing { id: string; memberId: string; outstanding: number; installments: Installment[] }
export interface Signal { type: 'keterlambatan' | 'pembayaran_sebagian'; title: string; evidence: string[] }
export interface AuditEntry { at: string; actor: string; action: string; detail: string }
export interface CaseNote { id: string; at: string; actor: string; text: string }
export interface CollectionCase { id: string; financingId: string; signals: Signal[]; priority: Priority; status: CaseStatus; assignedTo: string | null; notes: CaseNote[]; history: AuditEntry[] }
export interface SeedData { members: Member[]; financings: Financing[]; cases: CollectionCase[] }
