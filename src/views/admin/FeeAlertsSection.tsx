import { Check, CheckCircle2, MessageCircle, Wallet } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BengkungBadge, FeeStatusBadge } from '@/views/components/BengkungBadge'
import { ActionButton } from '@/views/components/UiControls'

export function FeeAlertsSection({ controller }: { controller: DashboardController }) {
  const {
    meta,
    pendingFeeList,
    metrics,
    handleMarkFeePaid,
    setActiveWhatsAppMember,
    setFeeFilter,
  } = controller

  return (
    <section
      id="seksyen-yuran-tertunggak"
      aria-labelledby="fee-alerts-heading"
      className="rounded-3xl border border-rose-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rose-100/80 pb-4 dark:border-[#3E3743]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-[#D95D6D] dark:bg-rose-500/15 dark:text-rose-300">
              <Wallet className="h-4 w-4" />
            </span>
            <h2
              id="fee-alerts-heading"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-rose-50"
            >
              Yuran Tertunggak — {meta.currentMonthLabel}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-rose-200/65">
            Hantar peringatan WhatsApp satu klik atau tandakan bayaran sebagai{' '}
            <strong className="text-slate-700 dark:text-rose-100">Lunas</strong> serta-merta.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-200">
            {metrics.pendingFeeCount} Tertunggak · RM{metrics.pendingRM}
          </span>
          <button
            type="button"
            onClick={() => setFeeFilter('Tertunggak')}
            className="cursor-pointer rounded-full border border-slate-200 bg-[#F8F9FA] px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50/70 hover:text-rose-900 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-100 dark:hover:bg-[#3E3744]"
          >
            Tapis dalam Senarai
          </button>
        </div>
      </div>

      {pendingFeeList.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-6 py-8 text-center dark:border-emerald-800/60 dark:bg-emerald-950/30">
          <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
          <p className="mt-2 text-sm font-bold text-emerald-950 dark:text-emerald-200">
            Semua yuran bulanan telah Lunas!
          </p>
          <p className="mt-1 text-xs text-emerald-800/80 dark:text-emerald-300/75">
            Tiada tunggakan direkodkan untuk {meta.currentMonthLabel}.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {pendingFeeList.map((member) => (
            <div
              key={member.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-rose-200/60 bg-[#FFFBFB] p-4 transition hover:border-rose-300 hover:bg-white dark:border-[#4A4250] dark:bg-[#332E37] dark:hover:border-rose-400/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-sm font-bold text-slate-900 dark:text-rose-50">
                      {member.fullName}
                    </h3>
                    <BengkungBadge level={member.bengkung} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-rose-200/65">
                    {member.guardianName ? `Waris: ${member.guardianName}` : member.memberCode} ·{' '}
                    <span className="font-semibold text-slate-800 dark:text-rose-100">
                      RM{member.monthlyFeeRM.toFixed(2)}
                    </span>
                  </p>
                </div>
                <FeeStatusBadge status={member.feeStatus} />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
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
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
