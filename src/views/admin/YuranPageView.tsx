import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Search,
  Wallet,
} from 'lucide-react'
import type { DashboardController, FeeFilter } from '@/controllers/useDashboardController'
import { BengkungBadge, FeeStatusBadge } from '@/views/components/BengkungBadge'
import { ActionButton, SegmentedTabs } from '@/views/components/UiControls'

export function YuranPageView({ controller }: { controller: DashboardController }) {
  const {
    meta,
    pesilatOnlyList,
    metrics,
    handleOpenAdminHome,
    handleMarkFeePaid,
    handleToggleFeeStatus,
    setActiveWhatsAppMember,
  } = controller

  const [statusTab, setStatusTab] = useState<FeeFilter>('Tertunggak')
  const [query, setQuery] = useState('')

  const collectionRate = useMemo(() => {
    const total = metrics.collectedRM + metrics.pendingRM
    if (total === 0) return 100
    return Math.round((metrics.collectedRM / total) * 100)
  }, [metrics.collectedRM, metrics.pendingRM])

  const filteredFees = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pesilatOnlyList.filter((member) => {
      if (statusTab !== 'Semua' && member.feeStatus !== statusTab) return false
      if (!q) return true
      return (
        member.fullName.toLowerCase().includes(q) ||
        member.memberCode.toLowerCase().includes(q) ||
        (member.guardianName?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [pesilatOnlyList, statusTab, query])

  return (
    <div className="space-y-6">
      {/* Page Header & Prominent Back Navigation */}
      <div className="space-y-3">
        <div>
          <ActionButton
            variant="soft"
            size="lg"
            className="w-full sm:w-auto"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={handleOpenAdminHome}
          >
            Kembali ke Papan Pemuka
          </ActionButton>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              Yuran Bulanan
            </h1>
            <span className="rounded-full border border-red-200/80 bg-red-50 px-3 py-0.5 text-xs font-bold text-red-800 dark:border-red-400/30 dark:bg-red-500/20 dark:text-red-200">
              {meta.currentMonthLabel}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-red-100/70">
            Semak status bayaran pesilat, hantar peringatan WhatsApp satu klik, dan kemas kini status Lunas.
          </p>
        </div>
      </div>

      {/* Yuran Summary KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-red-300/80 bg-red-50/45 p-4 shadow-[0_1px_3px_rgba(220,38,38,0.05)] dark:border-[#7F1D1D] dark:bg-[#2C191B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between text-xs font-semibold text-red-800 dark:text-red-200">
            <span>Yuran Tertunggak</span>
            <Wallet className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            RM{metrics.pendingRM}
            <span className="ml-1.5 text-sm font-semibold text-[#B91C1C] dark:text-red-300">
              ({metrics.pendingFeeCount} pesilat)
            </span>
          </p>
          <p className="mt-0.5 text-xs text-red-700/80 dark:text-red-100/75">
            Menunggu pengesahan bayaran
          </p>
        </div>

        <div className="rounded-2xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.03)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-red-100/75">
            <span>Kutipan Lunas</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            RM{metrics.collectedRM}
            <span className="ml-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              ({metrics.paidFeeCount} pesilat)
            </span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-red-100/65">
            Telah disahkan bagi {meta.currentMonthLabel}
          </p>
        </div>

        <div className="rounded-2xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.03)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-red-100/75">
            <span>Kadar Kutipan Bulan Ini</span>
            <span className="font-bold text-[#B91C1C] dark:text-red-300">{collectionRate}%</span>
          </div>
          <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-red-100 dark:bg-[#3A3340]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#F87171] transition-all duration-500"
              style={{ width: `${collectionRate}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-red-100/65">
            Sasaran bulanan: RM{metrics.collectedRM + metrics.pendingRM}
          </p>
        </div>
      </div>

      {/* Main Yuran List Card */}
      <section
        aria-labelledby="yuran-list-heading"
        className="rounded-3xl border border-red-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-red-100/80 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#3E3743]">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="yuran-list-heading" className="sr-only">
              Senarai Status Yuran Pesilat
            </h2>
            <SegmentedTabs<FeeFilter>
              ariaLabel="Tapis status yuran"
              size="sm"
              value={statusTab}
              onChange={setStatusTab}
              options={[
                { value: 'Tertunggak', label: `Tertunggak (${metrics.pendingFeeCount})` },
                { value: 'Lunas', label: `Lunas (${metrics.paidFeeCount})` },
                { value: 'Semua', label: `Semua (${pesilatOnlyList.length})` },
              ]}
            />
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-red-100/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama pesilat atau waris..."
              aria-label="Cari nama pesilat atau waris"
              className="h-10 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
            />
          </div>
        </div>

        {filteredFees.length === 0 ? (
          <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-6 py-10 text-center dark:border-emerald-800/60 dark:bg-emerald-950/30">
            <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
            <p className="mt-2 text-sm font-bold text-emerald-950 dark:text-emerald-200">
              {statusTab === 'Tertunggak'
                ? 'Semua yuran bulanan telah Lunas!'
                : 'Tiada rekod ditemui untuk carian ini.'}
            </p>
            <p className="mt-1 text-xs text-emerald-800/80 dark:text-emerald-300/75">
              {statusTab === 'Tertunggak'
                ? `Tiada tunggakan direkodkan untuk ${meta.currentMonthLabel}.`
                : 'Cuba kata kunci lain atau tukar tab status.'}
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {filteredFees.map((member) => {
              const isPaid = member.feeStatus === 'Lunas'
              return (
                <div
                  key={member.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-red-200/60 bg-[#FAFAFA] p-4 transition hover:border-red-300 hover:bg-white dark:border-[#4A4250] dark:bg-[#332E37] dark:hover:border-red-400/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                          {member.fullName}
                        </h3>
                        <BengkungBadge level={member.bengkung} />
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-red-100/70">
                        {member.guardianName ? `Waris: ${member.guardianName}` : member.memberCode} ·{' '}
                        <span className="font-semibold text-slate-800 dark:text-red-50">
                          RM{member.monthlyFeeRM.toFixed(2)}
                        </span>
                      </p>
                      {isPaid && member.lastPaidDate && (
                        <p className="mt-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          Disahkan pada {member.lastPaidDate}
                        </p>
                      )}
                    </div>
                    <FeeStatusBadge status={member.feeStatus} />
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    {!isPaid ? (
                      <>
                        <ActionButton
                          variant="soft"
                          size="sm"
                          icon={<MessageCircle className="h-3.5 w-3.5" />}
                          onClick={() => setActiveWhatsAppMember(member)}
                        >
                          Peringatan WhatsApp
                        </ActionButton>

                        <ActionButton
                          variant="primary"
                          size="sm"
                          icon={<Check className="h-3.5 w-3.5" />}
                          onClick={() => handleMarkFeePaid(member.id)}
                        >
                          Tandakan Lunas
                        </ActionButton>
                      </>
                    ) : (
                      <ActionButton
                        variant="outline"
                        size="sm"
                        icon={<RotateCcw className="h-3.5 w-3.5" />}
                        onClick={() => handleToggleFeeStatus(member.id)}
                      >
                        Tukar ke Tertunggak
                      </ActionButton>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
