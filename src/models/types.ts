import type { GelanggangId } from './gelanggangModel'

export type UserRole = 'jurulatih_admin' | 'pesilat_parent'

export type BengkungLevel = 'Putih' | 'Hijau' | 'Merah' | 'Hitam'

export type FeeStatus = 'Lunas' | 'Tertunggak'

export type MemberCategory = 'Pesilat' | 'Jurulatih'

export interface Pesilat {
  id: string
  memberCode: string
  fullName: string
  icNumber?: string
  dateOfBirth?: string // ISO YYYY-MM-DD
  homeAddress?: string
  medicalConditions?: string
  gelanggang: GelanggangId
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
  icNumber?: string
  dateOfBirth?: string
  homeAddress?: string
  medicalConditions?: string
  gelanggang: GelanggangId
  guardianName?: string
  phone: string
  secondaryPhone?: string
  category: MemberCategory
  bengkung: BengkungLevel
  monthlyFeeRM: number
}

export interface UpdatePesilatPayload {
  fullName: string
  icNumber?: string
  dateOfBirth?: string
  homeAddress?: string
  medicalConditions?: string
  gelanggang: GelanggangId
  guardianName?: string
  phone: string
  secondaryPhone?: string
  category: MemberCategory
  bengkung: BengkungLevel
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
  highlight?: boolean
}
