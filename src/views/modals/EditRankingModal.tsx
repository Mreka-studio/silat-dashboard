import { useEffect, useState, type FormEvent } from 'react'
import { Save } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { getMemberAge, getPesilatAgeCategory } from '@/models/silatRepository'
import type { Pesilat } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton, StyledSelect } from '@/views/components/UiControls'

const NONE_VALUE = '__none__'

function formatPesilatOption(m: Pesilat): string {
  const age = getMemberAge(m.dateOfBirth)
  return `${m.fullName} (${m.bengkung}${age !== null ? ` · ${age} thn` : ''})`
}

export function EditRankingModal({ controller }: { controller: DashboardController }) {
  const {
    rankings,
    pesilatOnlyList,
    isEditRankingOpen,
    setIsEditRankingOpen,
    handleUpdateRankings,
  } = controller

  const [monthLabel, setMonthLabel] = useState(rankings.monthLabel)
  const [bestKanak, setBestKanak] = useState<[string, string, string]>([
    NONE_VALUE,
    NONE_VALUE,
    NONE_VALUE,
  ])
  const [bestRemaja, setBestRemaja] = useState<[string, string, string]>([
    NONE_VALUE,
    NONE_VALUE,
    NONE_VALUE,
  ])
  const [bestAdab, setBestAdab] = useState<[string, string, string]>([
    NONE_VALUE,
    NONE_VALUE,
    NONE_VALUE,
  ])

  useEffect(() => {
    if (!isEditRankingOpen) return
    setMonthLabel(rankings.monthLabel)
    setBestKanak([
      rankings.bestKanakKanak[0] ?? NONE_VALUE,
      rankings.bestKanakKanak[1] ?? NONE_VALUE,
      rankings.bestKanakKanak[2] ?? NONE_VALUE,
    ])
    setBestRemaja([
      rankings.bestRemajaDewasa[0] ?? NONE_VALUE,
      rankings.bestRemajaDewasa[1] ?? NONE_VALUE,
      rankings.bestRemajaDewasa[2] ?? NONE_VALUE,
    ])
    setBestAdab([
      rankings.bestAdab[0] ?? NONE_VALUE,
      rankings.bestAdab[1] ?? NONE_VALUE,
      rankings.bestAdab[2] ?? NONE_VALUE,
    ])
  }, [isEditRankingOpen, rankings])

  const kanakList = pesilatOnlyList.filter((m) => getPesilatAgeCategory(m) === 'kanak_kanak')
  const remajaList = pesilatOnlyList.filter((m) => getPesilatAgeCategory(m) === 'remaja_dewasa')

  const buildOptions = (primaryList: Pesilat[], includeAllFallback = true) => {
    const seen = new Set<string>()
    const opts: Array<{ value: string; label: string }> = [
      { value: NONE_VALUE, label: '— Belum dipilih —' },
    ]
    for (const m of primaryList) {
      seen.add(m.id)
      opts.push({ value: m.id, label: formatPesilatOption(m) })
    }
    if (includeAllFallback) {
      for (const m of pesilatOnlyList) {
        if (seen.has(m.id)) continue
        opts.push({ value: m.id, label: formatPesilatOption(m) })
      }
    }
    return opts
  }

  const kanakOptions = buildOptions(kanakList, true)
  const remajaOptions = buildOptions(remajaList, true)
  const allOptions = buildOptions(pesilatOnlyList, false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const normalize = (arr: [string, string, string]): [string | null, string | null, string | null] => [
      arr[0] === NONE_VALUE ? null : arr[0],
      arr[1] === NONE_VALUE ? null : arr[1],
      arr[2] === NONE_VALUE ? null : arr[2],
    ]
    handleUpdateRankings({
      monthLabel: monthLabel.trim() || rankings.monthLabel,
      bestKanakKanak: normalize(bestKanak),
      bestRemajaDewasa: normalize(bestRemaja),
      bestAdab: normalize(bestAdab),
    })
  }

  const updateSlot = (
    setter: React.Dispatch<React.SetStateAction<[string, string, string]>>,
    idx: 0 | 1 | 2,
    val: string,
  ) => {
    setter((prev) => {
      const next: [string, string, string] = [...prev]
      next[idx] = val
      return next
    })
  }

  return (
    <NativeModal
      open={isEditRankingOpen}
      onClose={() => setIsEditRankingOpen(false)}
      title="Sunting Carta Ranking Bulanan"
      subtitle="Pilih pemenang tempat Ke-1, Ke-2, dan Ke-3 bagi setiap kategori."
      maxWidthClass="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="ranking-month"
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
          >
            Bulan Penilaian
          </label>
          <input
            id="ranking-month"
            type="text"
            value={monthLabel}
            onChange={(e) => setMonthLabel(e.target.value)}
            placeholder="cth: Disember 2026"
            className="mt-1.5 h-10 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] px-3.5 text-sm text-slate-900 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
          />
        </div>

        {/* Group 1: Terbaik Kanak-Kanak */}
        <div className="space-y-2.5 rounded-2xl border border-red-100 bg-[#FAFAFA] p-4 dark:border-[#4A4250] dark:bg-[#2F2A33]">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#B91C1C] dark:text-red-300">
            Pesilat Bulanan Terbaik — Kanak-Kanak
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {([0, 1, 2] as const).map((idx) => (
              <div key={`kk-${idx}`}>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-red-100/80">
                  Tempat Ke-{idx + 1}
                </label>
                <StyledSelect
                  size="sm"
                  value={bestKanak[idx]}
                  onChange={(v) => updateSlot(setBestKanak, idx, v)}
                  className="mt-1"
                  options={kanakOptions}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Group 2: Terbaik Remaja / Dewasa */}
        <div className="space-y-2.5 rounded-2xl border border-red-100 bg-[#FAFAFA] p-4 dark:border-[#4A4250] dark:bg-[#2F2A33]">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Pesilat Bulanan Terbaik — Remaja / Dewasa
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {([0, 1, 2] as const).map((idx) => (
              <div key={`rd-${idx}`}>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-red-100/80">
                  Tempat Ke-{idx + 1}
                </label>
                <StyledSelect
                  size="sm"
                  value={bestRemaja[idx]}
                  onChange={(v) => updateSlot(setBestRemaja, idx, v)}
                  className="mt-1"
                  options={remajaOptions}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Group 3: Adab yang Baik (Tiada Kategori) */}
        <div className="space-y-2.5 rounded-2xl border border-red-100 bg-[#FAFAFA] p-4 dark:border-[#4A4250] dark:bg-[#2F2A33]">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Pesilat Bulanan Adab yang Baik (Tiada Kategori)
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {([0, 1, 2] as const).map((idx) => (
              <div key={`adab-${idx}`}>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-red-100/80">
                  Tempat Ke-{idx + 1}
                </label>
                <StyledSelect
                  size="sm"
                  value={bestAdab[idx]}
                  onChange={(v) => updateSlot(setBestAdab, idx, v)}
                  className="mt-1"
                  options={allOptions}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-red-100/80 pt-4 dark:border-[#3E3743]">
          <ActionButton
            type="button"
            variant="outline"
            size="md"
            onClick={() => setIsEditRankingOpen(false)}
          >
            Batal
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            size="md"
            icon={<Save className="h-4 w-4" />}
          >
            Simpan Ranking
          </ActionButton>
        </div>
      </form>
    </NativeModal>
  )
}
