import { HeartHandshake, Medal, Pencil, Sparkles, Trophy } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { getGelanggangInfo } from '@/models/gelanggangModel'
import type { Pesilat } from '@/models/types'
import { BengkungBadge } from '@/views/components/BengkungBadge'
import { MemberAvatar } from '@/views/components/MemberAvatar'
import { ActionButton } from '@/views/components/UiControls'

const RANK_STYLES = [
  {
    rank: 1,
    label: 'Ke-1',
    badgeClass:
      'bg-amber-400 text-amber-950 ring-2 ring-amber-300/60 dark:bg-amber-400 dark:text-amber-950',
    rowClass:
      'border-amber-200/90 bg-amber-50/55 dark:border-amber-400/35 dark:bg-amber-500/10',
  },
  {
    rank: 2,
    label: 'Ke-2',
    badgeClass:
      'bg-slate-200 text-slate-800 ring-2 ring-slate-200/70 dark:bg-slate-300 dark:text-slate-900',
    rowClass:
      'border-slate-200/80 bg-[#FAFAFA] dark:border-[#4A4250] dark:bg-[#332E37]',
  },
  {
    rank: 3,
    label: 'Ke-3',
    badgeClass:
      'bg-orange-200 text-orange-900 ring-2 ring-orange-200/70 dark:bg-orange-300 dark:text-orange-950',
    rowClass:
      'border-orange-200/70 bg-orange-50/35 dark:border-[#4A4250] dark:bg-[#332E37]',
  },
]

interface RankingCardProps {
  title: string
  subtitle: string
  icon: typeof Trophy
  accentClass: string
  ids: [string | null, string | null, string | null]
  memberMap: Map<string, Pesilat>
  highlightPesilatId?: string
}

function RankingCard({
  title,
  subtitle,
  icon: Icon,
  accentClass,
  ids,
  memberMap,
  highlightPesilatId,
}: RankingCardProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-red-100/90 bg-white p-4 shadow-xs dark:border-[#4A4250] dark:bg-[#2F2A33]">
      <div className="flex items-start gap-2.5 border-b border-red-100/80 pb-3 dark:border-[#3E3743]">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accentClass}`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold leading-snug text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-[11px] font-medium text-slate-500 dark:text-red-100/65">
            {subtitle}
          </p>
        </div>
      </div>

      <ol className="mt-3 space-y-2">
        {RANK_STYLES.map((style, idx) => {
          const id = ids[idx]
          const member = id ? memberMap.get(id) : undefined
          const gelanggang = member ? getGelanggangInfo(member.gelanggang) : null
          const isHighlighted = Boolean(highlightPesilatId && member?.id === highlightPesilatId)

          return (
            <li
              key={style.rank}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition ${style.rowClass} ${
                isHighlighted ? 'ring-2 ring-[#DC2626]/60 dark:ring-red-400/70' : ''
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${style.badgeClass}`}
              >
                {style.rank}
              </span>

              {member ? (
                <>
                  <MemberAvatar
                    fullName={member.fullName}
                    avatarUrl={member.avatarUrl}
                    category={member.category}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {member.fullName}
                      </p>
                      {isHighlighted && (
                        <span className="shrink-0 rounded-full bg-[#DC2626] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                          Anda
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[10px] font-medium text-slate-500 dark:text-red-100/65">
                      {gelanggang?.shortName} · {member.totalSessions} sesi
                    </p>
                  </div>
                  <BengkungBadge level={member.bengkung} />
                </>
              ) : (
                <span className="text-xs italic text-slate-400 dark:text-red-100/45">
                  Belum ditetapkan
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

interface RankingSectionProps {
  controller: DashboardController
  readOnly?: boolean
  highlightPesilatId?: string
}

export function RankingSection({
  controller,
  readOnly = false,
  highlightPesilatId,
}: RankingSectionProps) {
  const { rankings, pesilatList, setIsEditRankingOpen } = controller

  const memberMap = new Map<string, Pesilat>()
  for (const m of pesilatList) {
    memberMap.set(m.id, m)
  }

  return (
    <section
      aria-labelledby="ranking-heading"
      className="rounded-3xl border border-red-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-red-100/80 pb-4 dark:border-[#3E3743]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
            <Trophy className="h-4 w-4" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="ranking-heading"
                className="text-lg font-bold tracking-tight text-slate-900 dark:text-red-50"
              >
                Carta Ranking Bulanan
              </h2>
              <span className="rounded-full border border-red-200/80 bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-800 dark:border-red-400/30 dark:bg-red-500/20 dark:text-red-200">
                {rankings.monthLabel}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-red-200/65">
              Pengiktirafan Pesilat Bulanan Terbaik (mengikut kategori umur) &amp; Pesilat Bulanan Adab yang Baik.
            </p>
          </div>
        </div>

        {!readOnly && (
          <ActionButton
            variant="soft"
            size="sm"
            icon={<Pencil className="h-3.5 w-3.5" />}
            onClick={() => setIsEditRankingOpen(true)}
          >
            Sunting Ranking
          </ActionButton>
        )}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <RankingCard
          title="Pesilat Bulanan Terbaik"
          subtitle="Kategori Kanak-Kanak (≤ 12 tahun)"
          icon={Sparkles}
          accentClass="bg-red-50 text-[#DC2626] dark:bg-red-500/15 dark:text-red-300"
          ids={rankings.bestKanakKanak}
          memberMap={memberMap}
          highlightPesilatId={highlightPesilatId}
        />

        <RankingCard
          title="Pesilat Bulanan Terbaik"
          subtitle="Kategori Remaja / Dewasa (≥ 13 tahun)"
          icon={Medal}
          accentClass="bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
          ids={rankings.bestRemajaDewasa}
          memberMap={memberMap}
          highlightPesilatId={highlightPesilatId}
        />

        <RankingCard
          title="Pesilat Bulanan Adab yang Baik"
          subtitle="Terbuka · Tiada Kategori"
          icon={HeartHandshake}
          accentClass="bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
          ids={rankings.bestAdab}
          memberMap={memberMap}
          highlightPesilatId={highlightPesilatId}
        />
      </div>
    </section>
  )
}
