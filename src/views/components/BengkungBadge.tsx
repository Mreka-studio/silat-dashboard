import { BENGKUNG_SPECS } from '@/models/bengkungModel'
import type { BengkungLevel, FeeStatus } from '@/models/types'

const DARK_BENGKUNG_CLASSES: Record<BengkungLevel, string> = {
  Putih: 'dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
  Hijau: 'dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800/70',
  Merah: 'dark:bg-red-950/70 dark:text-red-200 dark:border-red-800/70',
  Hitam: 'dark:bg-[#141012] dark:text-amber-200 dark:border-amber-500/40',
}

export function BengkungBadge({ level }: { level: BengkungLevel }) {
  const spec = BENGKUNG_SPECS[level]
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${spec.badgeBg} ${spec.badgeText} ${spec.badgeBorder} ${DARK_BENGKUNG_CLASSES[level]}`}
    >
      <span
        className={`h-2 w-2 rounded-full border ${
          level === 'Hitam' ? 'border-amber-300/80' : 'border-black/15 dark:border-white/25'
        }`}
        style={{ backgroundColor: spec.swatchHex }}
        aria-hidden="true"
      />
      {level}
    </span>
  )
}

export function FeeStatusBadge({ status }: { status: FeeStatus }) {
  if (status === 'Lunas') {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
        Lunas
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-800 dark:border-red-800/70 dark:bg-red-950/60 dark:text-red-300">
      <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626] dark:bg-red-400" aria-hidden="true" />
      Tertunggak
    </span>
  )
}
