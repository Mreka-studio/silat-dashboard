import {
  Award,
  CheckCircle2,
  CreditCard,
  Pencil,
  Search,
  Users,
} from 'lucide-react'
import type { BeltFilter, DashboardController } from '@/controllers/useDashboardController'
import { computeGradingReadiness } from '@/models/bengkungModel'
import { BengkungBadge } from '@/views/components/BengkungBadge'
import { ActionButton, SegmentedTabs } from '@/views/components/UiControls'

export function MemberRosterSection({ controller }: { controller: DashboardController }) {
  const {
    filteredRoster,
    beltFilter,
    setBeltFilter,
    searchQuery,
    setSearchQuery,
    handleToggleCheckIn,
    handleOpenEditPesilat,
    setActiveDigitalIdMember,
  } = controller

  return (
    <section
      aria-labelledby="roster-heading"
      className="rounded-3xl border border-rose-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
    >
      {/* Header & Search */}
      <div className="flex flex-col gap-4 border-b border-rose-100/80 pb-4 dark:border-[#3E3743]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-[#D95D6D] dark:bg-rose-500/15 dark:text-rose-300">
                <Users className="h-4 w-4" />
              </span>
              <h2
                id="roster-heading"
                className="text-lg font-bold tracking-tight text-slate-900 dark:text-rose-50"
              >
                Senarai Pesilat &amp; Tahap Bengkung
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-rose-200/65">
              Pantau kemajuan bengkung, rekod kehadiran malam ini dan paparan Kad Ahli Digital.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-rose-200/50" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama pesilat, kod atau waris..."
              aria-label="Cari nama pesilat, kod atau waris"
              className="h-10 w-full rounded-xl border border-rose-200/70 bg-[#F8F9FA] pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#D95D6D] focus:bg-white focus:outline-none dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-50 dark:placeholder:text-rose-100/50 dark:focus:border-rose-400 dark:focus:bg-[#28242B]"
            />
          </div>
        </div>

        {/* Belt Filter Row */}
        <div className="overflow-x-auto pb-1">
          <SegmentedTabs<BeltFilter>
            ariaLabel="Tapis mengikut tahap bengkung"
            size="sm"
            value={beltFilter}
            onChange={setBeltFilter}
            options={[
              { value: 'Semua', label: 'Semua' },
              { value: 'Putih', label: 'Putih' },
              { value: 'Hijau', label: 'Hijau' },
              { value: 'Merah', label: 'Merah' },
              { value: 'Hitam', label: 'Hitam' },
            ]}
          />
        </div>
      </div>

      {/* Responsive Semantic Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="roster-heading"
        className="silat-table-wrapper mt-4 rounded-2xl border border-rose-100/90 dark:border-[#423A48]"
      >
        <table className="silat-table text-left text-sm">
          <caption className="sr-only">
            Senarai aktif pesilat dan jurulatih gelanggang berserta tahap bengkung, kemajuan ujian dan kehadiran malam ini
          </caption>
          <thead className="bg-[#FFF4F5] text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-[#332E37] dark:text-rose-100/80">
            <tr>
              <th scope="col" className="border-b border-rose-100 bg-[#FFF4F5] px-4 py-3 dark:border-[#423A48] dark:bg-[#332E37]">
                Pesilat / Jurulatih
              </th>
              <th scope="col" className="border-b border-rose-100 bg-[#FFF4F5] px-3 py-3 dark:border-[#423A48] dark:bg-[#332E37]">
                Bengkung &amp; Kelayakan
              </th>
              <th scope="col" className="border-b border-rose-100 bg-[#FFF4F5] px-3 py-3 dark:border-[#423A48] dark:bg-[#332E37]">
                Sesi Malam Ini
              </th>
              <th
                scope="col"
                className="border-b border-rose-100 bg-[#FFF4F5] px-4 py-3 text-right dark:border-[#423A48] dark:bg-[#332E37]"
              >
                Tindakan Pantas
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-rose-100/70 bg-white dark:divide-[#3B3442] dark:bg-[#28242B]">
            {filteredRoster.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-10 text-center text-sm text-slate-500 dark:text-rose-200/65"
                >
                  Tiada rekod ditemui untuk tapisan semasa.
                </td>
              </tr>
            ) : (
              filteredRoster.map((member) => {
                const readiness = computeGradingReadiness(member)
                return (
                  <tr
                    key={member.id}
                    className="transition hover:bg-rose-50/40 dark:hover:bg-[#312C35]"
                  >
                    <th
                      scope="row"
                      className="bg-white px-4 py-3.5 font-normal dark:bg-[#28242B]"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            member.category === 'Jurulatih'
                              ? 'bg-[#2B171B] text-rose-200 dark:bg-rose-200 dark:text-[#2B171B]'
                              : 'bg-rose-100/80 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                          }`}
                        >
                          {member.fullName
                            .split(' ')
                            .slice(0, 2)
                            .map((part) => part[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate font-bold text-slate-900 dark:text-rose-50">
                              {member.fullName}
                            </span>
                            {member.category === 'Jurulatih' && (
                              <span className="rounded bg-[#2B171B] px-1.5 py-0.5 text-[10px] font-bold text-rose-200 dark:bg-rose-200 dark:text-[#2B171B]">
                                Jurulatih
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-rose-200/60">
                            {member.memberCode}
                            {member.guardianName ? ` · Waris: ${member.guardianName}` : ''}
                          </p>
                        </div>
                      </div>
                    </th>

                    <td data-label="Bengkung" className="px-3 py-3.5">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <BengkungBadge level={member.bengkung} />
                          {readiness.isReadyForGrading && (
                            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
                              <Award className="h-3 w-3 shrink-0" />
                              Layak Ujian
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-rose-100 dark:bg-[#32272C]">
                            <div
                              className={`h-full rounded-full ${
                                readiness.isReadyForGrading
                                  ? 'bg-[#C94C5C] dark:bg-rose-300'
                                  : 'bg-[#E88A96] dark:bg-rose-400'
                              }`}
                              style={{ width: `${readiness.sessionProgressPct}%` }}
                            />
                          </div>
                          <span className="whitespace-nowrap text-[11px] font-medium text-slate-500 dark:text-rose-200/60">
                            {readiness.nextLevel
                              ? `${readiness.sessionsCompleted}/${readiness.sessionsRequired} sesi`
                              : `${member.totalSessions} sesi`}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td data-label="Kehadiran" className="px-3 py-3.5">
                      <button
                        type="button"
                        onClick={() => handleToggleCheckIn(member.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          member.checkedInTonight
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-rose-300 hover:text-rose-800 dark:border-[#3A2E33] dark:bg-[#261F23] dark:text-rose-200/75 dark:hover:border-rose-400/50'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        {member.checkedInTonight
                          ? `Hadir (${member.lastCheckInTime ?? 'Ya'})`
                          : 'Tanda Hadir'}
                      </button>
                    </td>

                    <td data-label="Tindakan" className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <ActionButton
                          variant="soft"
                          size="sm"
                          icon={<Pencil className="h-3.5 w-3.5" />}
                          onClick={() => handleOpenEditPesilat(member)}
                          aria-label={`Sunting ${member.fullName}`}
                        >
                          Sunting
                        </ActionButton>
                        <ActionButton
                          variant="outline"
                          size="sm"
                          icon={<CreditCard className="h-3.5 w-3.5" />}
                          onClick={() => setActiveDigitalIdMember(member)}
                        >
                          Kad Digital
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
