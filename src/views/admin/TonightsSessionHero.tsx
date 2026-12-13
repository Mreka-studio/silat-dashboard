import { useState } from 'react'
import {
  Award,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  MapPin,
  QrCode,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { ActionButton } from '@/views/components/UiControls'
import { PosterPreviewModal } from '@/views/modals/PosterPreviewModal'

export function TonightsSessionHero({ controller }: { controller: DashboardController }) {
  const {
    tonightsSession,
    nearestEvent,
    metrics,
    setIsCheckInOpen,
    handleFocusPendingFees,
    setIsRegisterOpen,
  } = controller

  const heroTitle = nearestEvent ? nearestEvent.event.title : tonightsSession.title
  const heroDateLabel = nearestEvent
    ? nearestEvent.event.dateLabel
    : `${tonightsSession.dateLabel} · ${tonightsSession.timeRange}`
  const heroSummary = nearestEvent
    ? nearestEvent.event.summary
    : `Fokus latihan: ${tonightsSession.focusTopic}. Diketuai oleh ${tonightsSession.leadJurulatih}.`
  const heroLocation = nearestEvent ? nearestEvent.event.location : tonightsSession.location
  const heroSessionPeriod = nearestEvent ? nearestEvent.sessionPeriodLabel : 'Sesi Malam'
  const heroEventType = nearestEvent ? nearestEvent.event.type : null
  const heroCountdown = nearestEvent ? nearestEvent.countdownLabel : null
  const [isPosterOpen, setIsPosterOpen] = useState(false)

  return (
    <section aria-label="Sesi Malam Ini dan Ringkasan Operasi" className="space-y-4">
      {/* Above-the-fold Red Pastel Hero Card */}
      <div className="relative overflow-hidden rounded-3xl border border-red-300/40 bg-gradient-to-br from-[#B91C1C] via-[#DC2626] to-[#EF4444] p-4 text-white shadow-[0_18px_42px_rgba(220,38,38,0.2)] sm:p-8 dark:border-red-400/20 dark:from-[#7F1D1D] dark:via-[#991B1B] dark:to-[#B91C1C]">
        {/* Soft pastel light highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-red-200/30 blur-3xl dark:bg-red-300/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-white/15 blur-3xl dark:bg-red-400/10"
        />

        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
          {/* Left: Nearest Upcoming Event & Primary CTA Hierarchy */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#991B1B] shadow-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {heroSessionPeriod}
              </span>
              {heroEventType && (
                <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                  {heroEventType}
                </span>
              )}
              {heroCountdown && (
                <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold text-red-50 backdrop-blur-xs">
                  {heroCountdown}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/15 px-3 py-1 text-xs font-semibold text-red-50">
                <Clock className="h-3.5 w-3.5 text-red-100" />
                {heroDateLabel}
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {heroTitle}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-red-50/95">
                {heroSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-red-50/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-red-100" />
                {heroLocation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-red-100" />
                Latihan Malam Ini: {tonightsSession.timeRange}
              </span>
              {nearestEvent?.event.posterUrl && (
                <button
                  type="button"
                  onClick={() => setIsPosterOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/25"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Lihat Poster Acara
                </button>
              )}
            </div>

            {/* Primary CTA Hierarchy: 1. Rekod Kehadiran, 2. Susulan Yuran Tertunggak, 3. Daftar Pesilat Baharu */}
            <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
              <ActionButton
                variant="heroPrimary"
                size="lg"
                className="w-full sm:w-auto"
                icon={<QrCode className="h-4 w-4" />}
                onClick={() => setIsCheckInOpen(true)}
              >
                Rekod Kehadiran (Sesi Malam Ini)
              </ActionButton>

              <ActionButton
                variant="heroGhost"
                size="lg"
                className="w-full sm:w-auto"
                icon={<Wallet className="h-4 w-4" />}
                onClick={handleFocusPendingFees}
              >
                Susulan Yuran Tertunggak
              </ActionButton>

              <ActionButton
                variant="heroGhost"
                size="lg"
                className="w-full sm:w-auto"
                icon={<UserPlus className="h-4 w-4" />}
                onClick={() => setIsRegisterOpen(true)}
              >
                Daftar Pesilat Baharu
              </ActionButton>
            </div>
          </div>

          {/* Right: Live Attendance Crisp Translucent Panel */}
          <div className="rounded-2xl border border-white/25 bg-white/16 p-5 text-white shadow-sm backdrop-blur-md dark:bg-black/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-red-50">
                Kehadiran Langsung
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {metrics.attendanceRate}%
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-tight text-white">
                {metrics.checkedInCount}
              </span>
              <span className="text-sm font-medium text-red-50/85">
                / {metrics.totalActive} ahli hadir
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/15">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{ width: `${metrics.attendanceRate}%` }}
              />
            </div>

            <p className="mt-3 text-xs leading-relaxed text-red-50/90">
              Imbas Kad Ahli Digital (QR) di pintu gelanggang atau tanda kehadiran satu sentuhan (&lt;2 saat).
            </p>
          </div>
        </div>
      </div>

      {/* Operational KPI Strip — Clean White Cards on #F8F9FA (Elevated Dark Cards on #1C191E) */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.03)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-red-100/75">
            <span>Hadir Malam Ini</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {metrics.checkedInCount}
            <span className="ml-1 text-sm font-medium text-slate-400 dark:text-red-100/55">
              / {metrics.totalActive}
            </span>
          </p>
          <p className="mt-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Sesi sedang berlangsung
          </p>
        </div>

        <button
          type="button"
          onClick={handleFocusPendingFees}
          className="cursor-pointer rounded-2xl border border-red-300/80 bg-red-50/45 p-4 text-left shadow-[0_1px_3px_rgba(220,38,38,0.05)] transition hover:border-[#DC2626] dark:border-[#7F1D1D] dark:bg-[#2C191B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)] dark:hover:border-red-400/70"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-red-800 dark:text-red-200">
            <span>Yuran Tertunggak</span>
            <Wallet className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {metrics.pendingFeeCount}
            <span className="ml-1.5 text-sm font-bold text-[#B91C1C] dark:text-red-300">
              (RM{metrics.pendingRM})
            </span>
          </p>
          <p className="mt-0.5 text-xs text-red-700/80 dark:text-red-100/75">
            Klik untuk buka halaman Yuran →
          </p>
        </button>

        <div className="rounded-2xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.03)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-red-100/75">
            <span>Kutipan Bulan Ini</span>
            <Users className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            RM{metrics.collectedRM}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-red-100/65">
            {metrics.paidFeeCount} pesilat telah Lunas
          </p>
        </div>

        <div className="rounded-2xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.03)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-red-100/75">
            <span>Layak Ujian Bengkung</span>
            <Award className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {metrics.gradingReadyCount}
            <span className="ml-1 text-sm font-medium text-slate-400 dark:text-red-100/55">
              pesilat
            </span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-red-100/65">
            Cukup syarat sesi &amp; tempoh
          </p>
        </div>
      </div>

      <PosterPreviewModal
        announcement={isPosterOpen && nearestEvent ? nearestEvent.event : null}
        onClose={() => setIsPosterOpen(false)}
      />
    </section>
  )
}
