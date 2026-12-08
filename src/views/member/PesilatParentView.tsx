import {
  Award,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BENGKUNG_ORDER, BENGKUNG_SPECS, computeGradingReadiness } from '@/models/bengkungModel'
import { BengkungBadge, FeeStatusBadge } from '@/views/components/BengkungBadge'
import { QrCodeSvg } from '@/views/components/QrCodeSvg'
import { ActionButton } from '@/views/components/UiControls'

export function PesilatParentView({ controller }: { controller: DashboardController }) {
  const {
    meta,
    tonightsSession,
    pesilatOnlyList,
    activeParentPesilat,
    selectedParentPesilatId,
    setSelectedParentPesilatId,
    handleToggleCheckIn,
    handleMarkFeePaid,
    setActiveDigitalIdMember,
    announcements,
  } = controller

  if (!activeParentPesilat) return null

  const readiness = computeGradingReadiness(activeParentPesilat)
  const currentBeltIndex = BENGKUNG_ORDER.indexOf(activeParentPesilat.bengkung)

  return (
    <div className="space-y-6">
      {/* Demo Profile Selector for Pesilat / Ibu Bapa */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/60 bg-white px-4 py-3 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#C94C5C] dark:text-rose-300">
            Paparan Pesilat / Ibu Bapa
          </p>
          <p className="text-sm font-bold text-slate-900 dark:text-rose-50">
            Selamat kembali, {activeParentPesilat.guardianName ?? activeParentPesilat.fullName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="parent-pesilat-select"
            className="text-xs font-semibold text-slate-500 dark:text-rose-200/65"
          >
            Profil Pesilat:
          </label>
          <select
            id="parent-pesilat-select"
            value={selectedParentPesilatId}
            onChange={(e) => setSelectedParentPesilatId(e.target.value)}
            className="h-9 rounded-xl border border-rose-200/80 bg-rose-50/60 px-3 text-xs font-semibold text-slate-800 focus:border-[#D95D6D] focus:bg-white focus:outline-none dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-100"
          >
            {pesilatOnlyList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName} ({p.bengkung} · {p.feeStatus})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Above-the-Fold Grid: Priority 1 (Kad Ahli Digital QR) + Priority 2 & 3 (Yuran + Sesi & Bengkung) */}
      <div className="grid gap-6 lg:grid-cols-[400px_minmax(0,1fr)]">
        {/* Priority 1: Kad Ahli Digital (QR) ready for entrance check-in */}
        <div className="relative overflow-hidden rounded-3xl border border-rose-300/40 bg-gradient-to-br from-[#C84B5C] via-[#D86675] to-[#E58A96] p-6 text-white shadow-[0_18px_42px_rgba(200,75,92,0.22)] dark:border-rose-400/20 dark:from-[#6E222E] dark:via-[#8A2E3C] dark:to-[#A64251]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-rose-200/30 blur-3xl dark:bg-rose-300/15"
          />

          <div className="relative flex h-full flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-rose-100">
                  Kad Ahli Digital
                </p>
                <p className="text-xs font-medium text-white/90">{meta.branchName}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-200" />
                {activeParentPesilat.status}
              </span>
            </div>

            {/* Crisp QR Code Container */}
            <div className="rounded-2xl border border-white/25 bg-white/16 p-5 text-center backdrop-blur-md dark:bg-black/20">
              <div className="mx-auto inline-flex rounded-2xl bg-white p-3 shadow-md">
                <QrCodeSvg value={activeParentPesilat.memberCode} size={156} />
              </div>
              <p className="mt-3 font-mono text-sm font-extrabold tracking-wider text-white">
                {activeParentPesilat.memberCode}
              </p>
              <p className="mt-0.5 text-xs text-rose-50/90">
                Tunjukkan di pintu masuk gelanggang untuk rekod kehadiran pantas
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between border-t border-white/20 pt-3">
                <div>
                  <h2 className="text-base font-extrabold text-white">
                    {activeParentPesilat.fullName}
                  </h2>
                  <p className="text-xs text-rose-50/85">
                    Bengkung {activeParentPesilat.bengkung} · {activeParentPesilat.totalSessions} sesi selesai
                  </p>
                </div>
                <BengkungBadge level={activeParentPesilat.bengkung} />
              </div>

              <div className="flex flex-wrap gap-2">
                <ActionButton
                  variant="heroPrimary"
                  size="md"
                  className="flex-1"
                  icon={<CheckCircle2 className="h-4 w-4" />}
                  onClick={() => handleToggleCheckIn(activeParentPesilat.id)}
                >
                  {activeParentPesilat.checkedInTonight
                    ? `Hadir (${activeParentPesilat.lastCheckInTime ?? 'Ya'})`
                    : 'Daftar Masuk Malam Ini'}
                </ActionButton>
                <ActionButton
                  variant="heroGhost"
                  size="md"
                  icon={<CreditCard className="h-4 w-4" />}
                  onClick={() => setActiveDigitalIdMember(activeParentPesilat)}
                >
                  Besarkan
                </ActionButton>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Priority 2 (Fee Status) + Priority 3 (Next Session & Belt Progression) */}
        <div className="space-y-5">
          {/* Priority 2: Current Fee Status & Payment Confirmation */}
          <div className="rounded-3xl border border-rose-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                    activeParentPesilat.feeStatus === 'Lunas'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-rose-50 text-[#D95D6D] dark:bg-rose-500/15 dark:text-rose-300'
                  }`}
                >
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-rose-50">
                      Status Yuran — {activeParentPesilat.feeMonthLabel}
                    </h2>
                    <FeeStatusBadge status={activeParentPesilat.feeStatus} />
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-rose-200/75">
                    {activeParentPesilat.feeStatus === 'Lunas'
                      ? `Bayaran RM${activeParentPesilat.monthlyFeeRM.toFixed(2)} telah disahkan pada ${activeParentPesilat.lastPaidDate ?? 'bulan ini'}. Terima kasih!`
                      : `Yuran bulanan sebanyak RM${activeParentPesilat.monthlyFeeRM.toFixed(2)} belum diselesaikan. Sila buat bayaran dan sahkan di sini.`}
                  </p>
                </div>
              </div>

              {activeParentPesilat.feeStatus === 'Tertunggak' && (
                <ActionButton
                  variant="primary"
                  size="md"
                  icon={<CheckCircle2 className="h-4 w-4" />}
                  onClick={() => handleMarkFeePaid(activeParentPesilat.id)}
                >
                  Sahkan Bayaran RM{activeParentPesilat.monthlyFeeRM}
                </ActionButton>
              )}
            </div>
          </div>

          {/* Priority 3A: Next Training Session */}
          <div className="rounded-3xl border border-rose-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 dark:bg-rose-500/15 dark:text-rose-200">
                <Clock className="h-3.5 w-3.5" />
                Sesi Latihan Seterusnya
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-rose-200/60">
                {tonightsSession.dateLabel}
              </span>
            </div>

            <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-rose-50">
              {tonightsSession.timeRange} — {tonightsSession.focusTopic}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-rose-200/65">
              <MapPin className="h-3.5 w-3.5 text-[#D95D6D] dark:text-rose-300" />
              {tonightsSession.location} · {tonightsSession.leadJurulatih}
            </p>
          </div>

          {/* Priority 3B: Progress Toward Next Bengkung */}
          <div className="rounded-3xl border border-rose-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#D95D6D] dark:text-rose-300" />
                <h2 className="text-base font-bold text-slate-900 dark:text-rose-50">
                  Kemajuan Tahap Bengkung
                </h2>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  readiness.isReadyForGrading
                    ? 'bg-rose-100 text-rose-900 dark:bg-rose-500/25 dark:text-rose-100'
                    : 'bg-slate-100 text-slate-700 dark:bg-[#2A2226] dark:text-rose-200/80'
                }`}
              >
                {readiness.statusLabel}
              </span>
            </div>

            {/* Belt Ladder */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {BENGKUNG_ORDER.map((level, idx) => {
                const spec = BENGKUNG_SPECS[level]
                const achieved = idx <= currentBeltIndex
                const isCurrent = idx === currentBeltIndex
                return (
                  <div
                    key={level}
                    className={`rounded-2xl border p-2.5 text-center transition ${
                      isCurrent
                        ? 'border-[#D95D6D] bg-rose-50/80 ring-2 ring-[#D95D6D]/20 dark:border-rose-400 dark:bg-rose-500/20'
                        : achieved
                          ? 'border-rose-100 bg-rose-50/30 dark:border-[#4A4250] dark:bg-[#332E37]'
                          : 'border-dashed border-slate-200 bg-white opacity-65 dark:border-[#4A4250] dark:bg-[#231F26]'
                    }`}
                  >
                    <div
                      className="mx-auto h-3 w-10 rounded-full border border-black/15 dark:border-white/20"
                      style={{ backgroundColor: spec.swatchHex }}
                    />
                    <p className="mt-1.5 text-xs font-bold text-slate-900 dark:text-rose-50">
                      {level}
                    </p>
                    <p className="text-[10px] font-medium text-slate-500 dark:text-rose-200/60">
                      {isCurrent ? 'Semasa' : achieved ? 'Lulus' : 'Akan Datang'}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Session Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-rose-200/75">
                <span>
                  Latihan dalam Bengkung {activeParentPesilat.bengkung}:{' '}
                  <strong className="text-slate-900 dark:text-rose-50">
                    {readiness.sessionsCompleted} / {readiness.sessionsRequired} sesi
                  </strong>
                </span>
                <span>{readiness.sessionProgressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-rose-100 dark:bg-[#32272C]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#D95D6D] to-[#EC8E9A] transition-all duration-500"
                  style={{ width: `${readiness.sessionProgressPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-rose-200/60">
                Tempoh dalam tahap semasa: <strong>{readiness.monthsInGrade} bulan</strong> (syarat minimum{' '}
                {readiness.minMonthsRequired} bulan).
              </p>
            </div>
          </div>

          {/* Upcoming Highlight Announcement */}
          {announcements[0] && (
            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/55 p-4 dark:border-[#6B3E4B] dark:bg-[#35242B]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C94C5C] dark:text-rose-300">
                Pengumuman Terdekat · {announcements[0].type}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 dark:text-rose-50">
                {announcements[0].title}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-rose-200/70">
                {announcements[0].dateLabel} · {announcements[0].location}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
