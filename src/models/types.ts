import type { GelanggangId } from './gelanggangModel'

export type UserRole = 'jurulatih_admin' | 'pesilat_parent'

export type BengkungLevel = 'Putih' | 'Hijau' | 'Merah' | 'Hitam'

export type FeeStatus = 'Lunas' | 'Tertunggak'

export type MemberCategory = 'Pesilat' | 'Jurulatih'

export interface Pesilat {
  id: string
  memberCode: string
  fullName: string
  avatarUrl?: string
  icNumber?: string
  dateOfBirth?: string // ISO YYYY-MM-DD
  homeAddress?: string
  medicalConditions?: string
  gelanggang: GelanggangId
  gelanggangList?: GelanggangId[]
  guardianName?: string
  phone: string // Malaysian format e.g. 60123456789
  secondaryPhone?: string
  category: MemberCategory
  bengkung: BengkungLevel
  joinedDate: string // ISO date
  bengkungSince: string // ISO date
  sessionsCompletedInGrade: number
  totalSessions: number
  feeStatus: FeeStatus
  monthlyFeeRM: number
  lastPaidDate?: string
  feeMonthLabel: string
  checkedInTonight: boolean
  lastCheckInTime?: string
  status: 'Aktif' | 'Cuti'
}

export interface TrainingSession {
  id: string
  title: string
  dateLabel: string
  timeRange: string
  location: string
  leadJurulatih: string
  focusTopic: string
  isLive: boolean
  weatherNote?: string
}

export interface Announcement {
  id: string
  type: 'Ujian Bengkung' | 'Kejohanan' | 'Majlis' | 'Notis Gelanggang'
  title: string
  eventDate: string // ISO YYYY-MM-DD for nearest-date sorting
  timeLabel?: string
  dateLabel: string
  location: string
  summary: string
  posterUrl?: string
  highlight?: boolean
}

export interface GelanggangMeta {
  name: string
  branchName: string
  brandCredit: string
  currentMonthLabel: string
  defaultMonthlyFeeRM: number
}

export interface NewPesilatPayload {
  fullName: string
  avatarUrl?: string
  icNumber?: string
  dateOfBirth?: string
  homeAddress?: string
  medicalConditions?: string
  gelanggang: GelanggangId
  gelanggangList?: GelanggangId[]
  guardianName?: string
  phone: string
  secondaryPhone?: string
  category: MemberCategory
  bengkung: BengkungLevel
  joinedDate?: string
  monthlyFeeRM: number
}

export interface UpdatePesilatPayload {
  fullName: string
  avatarUrl?: string
  icNumber?: string
  dateOfBirth?: string
  homeAddress?: string
  medicalConditions?: string
  gelanggang: GelanggangId
  gelanggangList?: GelanggangId[]
  guardianName?: string
  phone: string
  secondaryPhone?: string
  category: MemberCategory
  bengkung: BengkungLevel
  joinedDate?: string
  status: 'Aktif' | 'Cuti'
  monthlyFeeRM: number
  feeStatus: FeeStatus
  sessionsCompletedInGrade: number
  totalSessions: number
}

export interface NewAnnouncementPayload {
  type: Announcement['type']
  title: string
  eventDate: string
  timeLabel?: string
  dateLabel: string
  location: string
  summary: string
  posterUrl?: string
  highlight?: boolean
}

export type AgeCategory = 'kanak_kanak' | 'remaja_dewasa'

export interface MonthlyRankings {
  monthLabel: string
  /** Pesilat Bulanan Terbaik — Kategori Kanak-Kanak (Rank 1, 2, 3 pesilat IDs) */
  bestKanakKanak: [string | null, string | null, string | null]
  /** Pesilat Bulanan Terbaik — Kategori Remaja / Dewasa (Rank 1, 2, 3 pesilat IDs) */
  bestRemajaDewasa: [string | null, string | null, string | null]
  /** Pesilat Bulanan Adab yang Baik — Tiada Kategori (Rank 1, 2, 3 pesilat IDs) */
  bestAdab: [string | null, string | null, string | null]
}
