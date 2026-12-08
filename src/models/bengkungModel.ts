import type { BengkungLevel, Pesilat } from './types'

export interface BengkungSpec {
  level: BengkungLevel
  order: number
  nextLevel: BengkungLevel | null
  requiredSessions: number
  minMonthsInGrade: number
  labelMs: string
  badgeBg: string
  badgeText: string
  badgeBorder: string
  swatchHex: string
  accentRing: string
}

export const BENGKUNG_ORDER: BengkungLevel[] = ['Putih', 'Hijau', 'Merah', 'Hitam']

export const BENGKUNG_SPECS: Record<BengkungLevel, BengkungSpec> = {
  Putih: {
    level: 'Putih',
    order: 1,
    nextLevel: 'Hijau',
    requiredSessions: 16,
    minMonthsInGrade: 3,
    labelMs: 'Bengkung Putih',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    badgeBorder: 'border-slate-300',
    swatchHex: '#E2E8F0',
    accentRing: '#94A3B8',
  },
  Hijau: {
    level: 'Hijau',
    order: 2,
    nextLevel: 'Merah',
    requiredSessions: 24,
    minMonthsInGrade: 6,
    labelMs: 'Bengkung Hijau',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-800',
    badgeBorder: 'border-emerald-200',
    swatchHex: '#10B981',
    accentRing: '#059669',
  },
  Merah: {
    level: 'Merah',
    order: 3,
    nextLevel: 'Hitam',
    requiredSessions: 32,
    minMonthsInGrade: 9,
    labelMs: 'Bengkung Merah',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-800',
    badgeBorder: 'border-rose-200',
    swatchHex: '#E11D48',
    accentRing: '#BE123C',
  },
  Hitam: {
    level: 'Hitam',
    order: 4,
    nextLevel: null,
    requiredSessions: 40,
    minMonthsInGrade: 12,
    labelMs: 'Bengkung Hitam',
    badgeBg: 'bg-slate-900',
    badgeText: 'text-amber-200',
    badgeBorder: 'border-slate-700',
    swatchHex: '#0F172A',
    accentRing: '#D97706',
  },
}

export interface GradingReadiness {
  nextLevel: BengkungLevel | null
  sessionsCompleted: number
  sessionsRequired: number
  sessionProgressPct: number
  monthsInGrade: number
  minMonthsRequired: number
  isReadyForGrading: boolean
  statusLabel: string
}

export function calculateMonthsBetween(startIso: string, now: Date = new Date()): number {
  const start = new Date(startIso)
  if (Number.isNaN(start.getTime())) return 0
  const years = now.getFullYear() - start.getFullYear()
  const months = now.getMonth() - start.getMonth()
  return Math.max(0, years * 12 + months)
}

export function computeGradingReadiness(pesilat: Pesilat): GradingReadiness {
  const spec = BENGKUNG_SPECS[pesilat.bengkung]
  const monthsInGrade = calculateMonthsBetween(pesilat.bengkungSince)

  if (!spec.nextLevel) {
    return {
      nextLevel: null,
      sessionsCompleted: pesilat.sessionsCompletedInGrade,
      sessionsRequired: spec.requiredSessions,
      sessionProgressPct: 100,
      monthsInGrade,
      minMonthsRequired: spec.minMonthsInGrade,
      isReadyForGrading: false,
      statusLabel: 'Tahap Tertinggi (Jurulatih / Kanan)',
    }
  }

  const pct = Math.min(100, Math.round((pesilat.sessionsCompletedInGrade / spec.requiredSessions) * 100))
  const isReady =
    pesilat.sessionsCompletedInGrade >= spec.requiredSessions &&
    monthsInGrade >= spec.minMonthsInGrade

  const remainingSessions = Math.max(0, spec.requiredSessions - pesilat.sessionsCompletedInGrade)

  return {
    nextLevel: spec.nextLevel,
    sessionsCompleted: pesilat.sessionsCompletedInGrade,
    sessionsRequired: spec.requiredSessions,
    sessionProgressPct: pct,
    monthsInGrade,
    minMonthsRequired: spec.minMonthsInGrade,
    isReadyForGrading: isReady,
    statusLabel: isReady
      ? `Layak Ujian Bengkung ${spec.nextLevel}`
      : `${remainingSessions} sesi lagi ke ${spec.nextLevel}`,
  }
}
