import type { Announcement } from './types'

const MALAY_MONTHS: Record<string, number> = {
  januari: 0,
  jan: 0,
  februari: 1,
  feb: 1,
  mac: 2,
  mar: 2,
  april: 3,
  apr: 3,
  mei: 4,
  may: 4,
  jun: 5,
  julai: 6,
  jul: 6,
  ogos: 7,
  ogo: 7,
  aug: 7,
  september: 8,
  sep: 8,
  sept: 8,
  oktober: 9,
  okt: 9,
  oct: 9,
  november: 10,
  nov: 10,
  disember: 11,
  dis: 11,
  dec: 11,
}

/**
 * Parses a user-typed date string (e.g. "19/12/2026", "19-12-2026", "2026-12-19",
 * "19 Disember 2026", "19 Dis 2026") into ISO YYYY-MM-DD for nearest-event sorting.
 */
export function parseTypedEventDate(input: string): string | null {
  const raw = input.trim()
  if (!raw) return null

  const isoMatch = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (isoMatch) {
    const [, y, m, d] = isoMatch
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
  }

  const dmyMatch = raw.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/)
  if (dmyMatch) {
    const day = Number(dmyMatch[1])
    const month = Number(dmyMatch[2])
    let year = Number(dmyMatch[3])
    if (year < 100) year += 2000
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    }
  }

  const textMatch = raw
    .toLowerCase()
    .match(/(\d{1,2})\s*(?:[-–]\s*\d{1,2}\s*)?(januari|jan|februari|feb|mac|mar|april|apr|mei|may|jun|julai|jul|ogos|ogo|aug|september|sept|sep|oktober|okt|oct|november|nov|disember|dis|dec)\s+(\d{4})/)
  if (textMatch) {
    const day = Number(textMatch[1])
    const monthIndex = MALAY_MONTHS[textMatch[2]]
    const year = Number(textMatch[3])
    if (monthIndex !== undefined && day >= 1 && day <= 31) {
      return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    }
  }

  return null
}

/**
 * Resolves an announcement's calendar date to midnight local time.
 * Supports ISO `eventDate` (YYYY-MM-DD) and falls back to parsing Malay date labels.
 */
export function resolveAnnouncementDate(item: Announcement): Date | null {
  const parsed = parseTypedEventDate(item.eventDate || '') || parseTypedEventDate(item.dateLabel || '')
  if (!parsed) return null
  const [y, m, d] = parsed.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function formatMalayDateLabel(dateInput: string, timeLabel?: string): string {
  const cleanInput = dateInput.trim()
  const cleanTime = timeLabel?.trim()

  // If the user typed a pure ISO or DD/MM/YYYY date, format into friendly Malay date
  const isPureNumeric = /^\d{4}-\d{1,2}-\d{1,2}$/.test(cleanInput) || /^\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}$/.test(cleanInput)
  if (isPureNumeric) {
    const iso = parseTypedEventDate(cleanInput)
    if (iso) {
      const [y, m, d] = iso.split('-').map(Number)
      const date = new Date(y, m - 1, d)
      const formatted = date.toLocaleDateString('ms-MY', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
      return cleanTime ? `${formatted} · ${cleanTime}` : formatted
    }
  }

  return cleanTime ? `${cleanInput} · ${cleanTime}` : cleanInput
}

export type SessionPeriodLabel = 'Sesi Pagi' | 'Sesi Petang' | 'Sesi Malam'

/**
 * Determines "Sesi Pagi", "Sesi Petang", or "Sesi Malam" from a Malay/12h/24h time string.
 */
export function getSessionPeriodLabel(timeText?: string): SessionPeriodLabel {
  if (!timeText) return 'Sesi Malam'
  const raw = timeText.toUpperCase()

  if (/\b(PG|PAGI|AM)\b/.test(raw)) return 'Sesi Pagi'
  if (/\b(MLM|MALAM)\b/.test(raw)) return 'Sesi Malam'
  if (/\b(PTG|PETANG|TGH|TENGAHARI)\b/.test(raw)) return 'Sesi Petang'

  const match = raw.match(/(\d{1,2})(?::(\d{2}))?\s*(PM)?/)
  if (match) {
    let hour = Number(match[1])
    const isPm = Boolean(match[3])
    if (isPm && hour < 12) hour += 12
    if (hour < 12) return 'Sesi Pagi'
    if (hour < 19) return 'Sesi Petang'
    return 'Sesi Malam'
  }

  return 'Sesi Malam'
}

export interface NearestEventInfo {
  event: Announcement
  daysUntil: number
  countdownLabel: string
  sessionPeriodLabel: SessionPeriodLabel
}

export function sortAnnouncementsByDate(announcements: Announcement[]): Announcement[] {
  return [...announcements].sort((a, b) => {
    const da = resolveAnnouncementDate(a)?.getTime() ?? Number.MAX_SAFE_INTEGER
    const db = resolveAnnouncementDate(b)?.getTime() ?? Number.MAX_SAFE_INTEGER
    return da - db
  })
}

export function getNearestUpcomingEvent(
  announcements: Announcement[],
  now: Date = new Date(),
): NearestEventInfo | null {
  if (announcements.length === 0) return null

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const msPerDay = 86_400_000

  const withDates = announcements
    .map((event) => {
      const date = resolveAnnouncementDate(event)
      if (!date) return { event, daysUntil: Number.MAX_SAFE_INTEGER }
      const diffDays = Math.round((date.getTime() - todayStart) / msPerDay)
      return { event, daysUntil: diffDays }
    })
    .sort((a, b) => a.daysUntil - b.daysUntil)

  // Pick the closest event today or in the future; fallback to most recent past event
  const upcoming = withDates.find((entry) => entry.daysUntil >= 0)
  const chosen = upcoming ?? withDates[withDates.length - 1]
  if (!chosen) return null

  let countdownLabel = 'Acara Terdekat'
  if (chosen.daysUntil === 0) {
    countdownLabel = 'Hari Ini'
  } else if (chosen.daysUntil === 1) {
    countdownLabel = 'Esok'
  } else if (chosen.daysUntil > 1 && chosen.daysUntil < 3650) {
    countdownLabel = `${chosen.daysUntil} hari lagi`
  } else if (chosen.daysUntil < 0) {
    countdownLabel = `${Math.abs(chosen.daysUntil)} hari lalu`
  }

  const timeSource = chosen.event.timeLabel || chosen.event.dateLabel.split('·')[1] || chosen.event.dateLabel
  return {
    event: chosen.event,
    daysUntil: chosen.daysUntil,
    countdownLabel,
    sessionPeriodLabel: getSessionPeriodLabel(timeSource),
  }
}
