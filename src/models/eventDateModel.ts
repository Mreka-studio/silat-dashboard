import type { Announcement } from './types'

const MALAY_MONTHS: Record<string, number> = {
  januari: 0,
  februari: 1,
  mac: 2,
  april: 3,
  mei: 4,
  jun: 5,
  julai: 6,
  ogos: 7,
  september: 8,
  oktober: 9,
  november: 10,
  disember: 11,
}

/**
 * Resolves an announcement's calendar date to midnight local time.
 * Supports ISO `eventDate` (YYYY-MM-DD) and falls back to parsing Malay date labels.
 */
export function resolveAnnouncementDate(item: Announcement): Date | null {
  if (item.eventDate && /^\d{4}-\d{2}-\d{2}$/.test(item.eventDate)) {
    const [y, m, d] = item.eventDate.split('-').map(Number)
    return new Date(y, m - 1, d)
  }

  const match = item.dateLabel
    .toLowerCase()
    .match(/(\d{1,2})\s*(?:–\s*\d{1,2}\s*)?(januari|februari|mac|april|mei|jun|julai|ogos|september|oktober|november|disember)\s+(\d{4})/)
  if (!match) return null

  const day = Number(match[1])
  const monthIndex = MALAY_MONTHS[match[2]]
  const year = Number(match[3])
  return new Date(year, monthIndex, day)
}

export function formatMalayDateLabel(isoDate: string, timeLabel?: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return timeLabel ? `${isoDate} · ${timeLabel}` : isoDate
  const [y, m, d] = isoDate.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const formatted = date.toLocaleDateString('ms-MY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const cleanTime = timeLabel?.trim()
  return cleanTime ? `${formatted} · ${cleanTime}` : formatted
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
