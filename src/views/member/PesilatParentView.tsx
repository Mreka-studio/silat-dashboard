import { useState } from 'react'
import {
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  MapPin,
  ShieldCheck,
  Trophy,
  Wallet,
} from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BENGKUNG_ORDER, BENGKUNG_SPECS, computeGradingReadiness } from '@/models/bengkungModel'
import { getGelanggangInfo } from '@/models/gelanggangModel'
import type { BengkungLevel } from '@/models/types'
import { RankingSection } from '@/views/admin/RankingSection'
import { BengkungBadge, FeeStatusBadge } from '@/views/components/BengkungBadge'
import { MemberAvatar } from '@/views/components/MemberAvatar'
import { QrCodeSvg } from '@/views/components/QrCodeSvg'
import { ActionButton, StyledSelect } from '@/views/components/UiControls'
import { PosterPreviewModal } from '@/views/modals/PosterPreviewModal'

const BENGKUNG_SYLLABUS: Record<BengkungLevel, string[]> = {
  Putih: ['Bunga Sembah', 'Langkah Asas & Kekuda', 'Tangkisan & Elakan'],
  Hijau: ['Buah Pukulan 1–7', 'Kuncian Asas', 'Jurus Senaman Gelanggang'],
  Merah: ['Seni Keris & Parang', 'Buah Jatuhan & Tempur', 'Persediaan Ujian Hitam'],
  Hitam: ['Khatam Silibus Gelanggang', 'Bimbingan Pesilat Muda', 'Etika Jurulatih'],
}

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
    nearestEvent,
    rankings,
  } = controller

  const [isPosterOpen, setIsPosterOpen] = useState(false)

  if (!activeParentPesilat) return null

  const readiness = computeGradingReadiness(activeParentPesilat)
  const currentBeltIndex = BENGKUNG_ORDER.indexOf(activeParentPesilat.bengkung)
  const gelanggangInfo = getGelanggangInfo(activeParentPesilat.gelanggang)

  // Check if this pesilat holds any Top 3 monthly ranking
  const memberHonors: string[] = []
  const kkIdx = rankings.bestKanakKanak.indexOf(activeParentPesilat.id)
  if (kkIdx !== -1) memberHonors.push(`#${kkIdx + 1} Terbaik Kanak-Kanak`)
  const rdIdx = rankings.bestRemajaDewasa.indexOf(activeParentPesilat.id)
  if (rdIdx !== -1) memberHonors.push(`#${rdIdx + 1} Terbaik Remaja/Dewasa`)
  const adabIdx = rankings.bestAdab.indexOf(activeParentPesilat.id)
  if (adabIdx !== -1) memberHonors.push(`#${adabIdx + 1} Adab Terbaik`)

  return (
    <div className="flex h-full min-w-0 flex-col gap-3.5 lg:gap-4">
      {/* Compact Welcome & Profile Selector Bar */}
      <div className="flex shrink-0 flex-col gap-2.5 rounded-2xl border border-red-200/60 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-2.5 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
        <div className="min-w-0">
          <span className="block text-[11px] font-bold uppercase tracking-wide text-[#B91C1C] dark:text-red-300">
            Paparan Pesilat / Ibu Bapa
          </span>
          <span className="block truncate text-sm font-bold text-slate-900 dark:text-red-50">
            Selamat kembali, {activeParentPesilat.guardianName ?? activeParentPesilat.fullName}
          </span>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <label
            htmlFor="parent-pesilat-select"
            className="shrink-0 text-xs font-semibold text-slate-500 dark:text-red-200/65"
          >
            Profil:
          </label>
          <StyledSelect<string>
            id="parent-pesilat-select"
            size="sm"
            value={selectedParentPesilatId}
            onChange={setSelectedParentPesilatId}
            className="min-w-0 flex-1 sm:w-64 sm:flex-initial"
            options={pesilatOnlyList.map((p) => ({
              value: p.id,
              label: `${p.fullName} (${p.bengkung} · ${p.feeStatus})`,
            }))}
          />
        </div>
      </div>

      {/* Main 2-Column Zero-Scroll Desktop Grid (Strict grid-cols-1 min-w-0 on iPhone) */}
      <div className="grid min-h-0 min-w-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
        {/* Priority 1: Kad Ahli Digital (QR) ready for entrance check-in */}
        <div className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-red-300/40 bg-gradient-to-br from-[#B91C1C] via-[#DC2626] to-[#EF4444] p-4 text-white shadow-[0_18px_42px_rgba(220,38,38,0.22)] sm:p-5 dark:border-red-400/20 dark:from-[#7F1D1D] dark:via-[#991B1B] dark:to-[#B91C1C]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 h-52 w-52 rounded-full bg-red-200/30 blur-3xl dark:bg-red-300/15"
          />

          <div className="relative flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-red-100">
                  Kad Ahli Digital
                </p>
                <p className="text-xs font-semibold text-white">{gelanggangInfo.name}</p>
                <p className="text-[11px] text-red-100/85">{gelanggangInfo.location}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-200" />
                {activeParentPesilat.status}
              </span>
            </div>

            {/* Crisp QR Code Container */}
            <div className="rounded-2xl border border-white/25 bg-white/16 p-4 text-center backdrop-blur-md dark:bg-black/20">
              <div className="mx-auto inline-flex rounded-2xl bg-white p-2.5 shadow-md">
                <QrCodeSvg value={activeParentPesilat.memberCode} size={132} />
              </div>
              <p className="mt-2.5 font-mono text-sm font-extrabold tracking-wider text-white">
                {activeParentPesilat.memberCode}
              </p>
              <p className="mt-0.5 text-[11px] text-red-50/90">
                Tunjukkan di pintu masuk gelanggang untuk rekod kehadiran pantas
              </p>
            </div>

            <div className="space-y-2.5">
              {memberHonors.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {memberHonors.map((honor) => (
                    <span
                      key={honor}
                      className="inline-flex items-center gap-1 rounded-full bg-amber-300/95 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950 shadow-xs"
                    >
                      <Trophy className="h-3 w-3" />
                      {honor}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between gap-2 border-t border-white/20 pt-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <MemberAvatar
                    fullName={activeParentPesilat.fullName}
                    avatarUrl={activeParentPesilat.avatarUrl}
                    category={activeParentPesilat.category}
                    size="md"
                    className="ring-white/60"
                  />
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-extrabold text-white">
                      {activeParentPesilat.fullName}
                    </h2>
                    <p className="text-xs text-red-50/85">
                      Bengkung {activeParentPesilat.bengkung} · {activeParentPesilat.totalSessions} sesi selesai
                    </p>
                  </div>
                </div>
                <BengkungBadge level={activeParentPesilat.bengkung} />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <ActionButton
                  variant="heroPrimary"
                  size="md"
                  className="h-10 w-full text-xs sm:h-9 sm:w-auto sm:flex-1"
                  icon={<CheckCircle2 className="h-3.5 w-3.5" />}
                  onClick={() => handleToggleCheckIn(activeParentPesilat.id)}
                >
                  {activeParentPesilat.checkedInTonight
                    ? `Hadir (${activeParentPesilat.lastCheckInTime ?? 'Ya'})`
                    : 'Daftar Masuk Malam Ini'}
                </ActionButton>
                <ActionButton
                  variant="heroGhost"
                  size="md"
                  className="h-10 w-full text-xs sm:h-9 sm:w-auto"
                  icon={<CreditCard className="h-3.5 w-3.5" />}
                  onClick={() => setActiveDigitalIdMember(activeParentPesilat)}
                >
                  Besarkan
                </ActionButton>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Compact 3-Row Stack (Fee + 2-Col Session/Event + Belt Progression) */}
        <div className="flex min-h-0 min-w-0 flex-col justify-between gap-3.5">
          {/* Row 1: Current Fee Status & Inline Payment Confirmation */}
          <div className="rounded-3xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:px-5 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    activeParentPesilat.feeStatus === 'Lunas'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-red-50 text-[#DC2626] dark:bg-red-500/15 dark:text-red-300'
                  }`}
                >
                  <Wallet className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-red-50">
                      Status Yuran — {activeParentPesilat.feeMonthLabel}
                    </h2>
                    <FeeStatusBadge status={activeParentPesilat.feeStatus} />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-red-200/75">
                    {activeParentPesilat.feeStatus === 'Lunas'
                      ? `Bayaran RM${activeParentPesilat.monthlyFeeRM.toFixed(2)} disahkan pada ${activeParentPesilat.lastPaidDate ?? 'bulan ini'}.`
                      : `Yuran bulanan RM${activeParentPesilat.monthlyFeeRM.toFixed(2)} belum diselesaikan.`}
                  </p>
                </div>
              </div>

              {activeParentPesilat.feeStatus === 'Tertunggak' && (
                <ActionButton
                  variant="primary"
                  size="md"
                  className="shrink-0"
                  icon={<CheckCircle2 className="h-4 w-4" />}
                  onClick={() => handleMarkFeePaid(activeParentPesilat.id)}
                >
                  Sahkan Bayaran RM{activeParentPesilat.monthlyFeeRM}
                </ActionButton>
              )}
            </div>
          </div>

          {/* Row 2: Next Training Session + Nearest Event Side-by-Side */}
          <div className="grid min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.04)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-800 dark:bg-red-500/15 dark:text-red-200">
                  <Clock className="h-3 w-3 shrink-0" />
                  Sesi Latihan Seterusnya
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-red-200/60">
                  {tonightsSession.dateLabel}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-extrabold leading-snug text-slate-900 sm:text-base dark:text-red-50">
                {tonightsSession.timeRange} — {tonightsSession.focusTopic}
              </h3>
              <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-slate-500 dark:text-red-200/65">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626] dark:text-red-300" />
                <span>{tonightsSession.location}</span>
              </p>
            </div>

            {nearestEvent && (
              <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-red-200/80 bg-red-50/55 p-4 dark:border-[#7F1D1D] dark:bg-[#2C191B]">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C] dark:text-red-300">
                    Acara Terdekat · {nearestEvent.event.type}
                  </span>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#991B1B] dark:bg-[#28242B] dark:text-red-200">
                    {nearestEvent.countdownLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm font-extrabold leading-snug text-slate-900 sm:text-base dark:text-red-50">
                  {nearestEvent.event.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed font-medium text-slate-600 dark:text-red-200/75">
                  {nearestEvent.event.dateLabel} · {nearestEvent.event.location}
                </p>
                {nearestEvent.event.posterUrl && (
                  <button
                    type="button"
                    onClick={() => setIsPosterOpen(true)}
                    className="mt-2.5 flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-red-200/80 bg-white/90 p-1.5 pr-3 text-left transition hover:border-[#DC2626] dark:border-red-400/30 dark:bg-[#28242B] dark:hover:border-red-400"
                  >
                    <img
                      src={nearestEvent.event.posterUrl}
                      alt={`Poster ${nearestEvent.event.title}`}
                      className="h-11 w-11 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-bold text-slate-800 dark:text-red-50">
                        Poster Rasmi Acara
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B91C1C] dark:text-red-300">
                        <Eye className="h-3 w-3" />
                        Klik untuk lihat &amp; muat turun
                      </span>
                    </div>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Row 3: Progress Toward Next Bengkung */}
          <div className="flex flex-1 flex-col justify-between rounded-3xl border border-red-200/60 bg-white p-4 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:px-5 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_18px_rgba(0,0,0,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
                <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-red-50">
                  Kemajuan Tahap Bengkung
                </h2>
              </div>
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                  readiness.isReadyForGrading
                    ? 'bg-red-100 text-red-900 dark:bg-red-500/25 dark:text-red-100'
                    : 'bg-slate-100 text-slate-700 dark:bg-[#332E37] dark:text-red-200/80'
                }`}
              >
                {readiness.statusLabel}
              </span>
            </div>

            {/* Belt Ladder */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BENGKUNG_ORDER.map((level, idx) => {
                const spec = BENGKUNG_SPECS[level]
                const achieved = idx <= currentBeltIndex
                const isCurrent = idx === currentBeltIndex
                return (
                  <div
                    key={level}
                    className={`rounded-2xl border px-2 py-2 text-center transition ${
                      isCurrent
                        ? 'border-[#DC2626] bg-red-50/80 ring-2 ring-[#DC2626]/20 dark:border-red-400 dark:bg-red-500/20'
                        : achieved
                          ? 'border-red-100 bg-red-50/30 dark:border-[#4A4250] dark:bg-[#332E37]'
                          : 'border-dashed border-slate-200 bg-white opacity-65 dark:border-[#4A4250] dark:bg-[#231F26]'
                    }`}
                  >
                    <div
                      className="mx-auto h-2.5 w-9 rounded-full border border-black/15 dark:border-white/20"
                      style={{ backgroundColor: spec.swatchHex }}
                    />
                    <p className="mt-1 text-xs font-bold text-slate-900 dark:text-red-50">
                      {level}
                    </p>
                    <p className="text-[10px] font-medium text-slate-500 dark:text-red-200/60">
                      {isCurrent ? 'Semasa' : achieved ? 'Lulus' : 'Akan Datang'}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Grading Readiness Checklist (3-column strip) */}
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-red-100 bg-[#FAFAFA] px-3 py-2 dark:border-[#4A4250] dark:bg-[#332E37]">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-red-100/70">
                  <span>Syarat Sesi</span>
                  <CalendarCheck
                    className={`h-3.5 w-3.5 ${
                      readiness.sessionsCompleted >= readiness.sessionsRequired
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#DC2626] dark:text-red-300'
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  {readiness.sessionsCompleted} / {readiness.sessionsRequired} sesi
                </p>
              </div>

              <div className="rounded-2xl border border-red-100 bg-[#FAFAFA] px-3 py-2 dark:border-[#4A4250] dark:bg-[#332E37]">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-red-100/70">
                  <span>Tempoh Tahap</span>
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${
                      readiness.monthsInGrade >= readiness.minMonthsRequired
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-400 dark:text-red-100/40'
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  {readiness.monthsInGrade} / {readiness.minMonthsRequired} bulan
                </p>
              </div>

              <div className="rounded-2xl border border-red-100 bg-[#FAFAFA] px-3 py-2 dark:border-[#4A4250] dark:bg-[#332E37]">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-red-100/70">
                  <span>Kelayakan Yuran</span>
                  <Wallet
                    className={`h-3.5 w-3.5 ${
                      activeParentPesilat.feeStatus === 'Lunas'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#DC2626] dark:text-red-300'
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  {activeParentPesilat.feeStatus === 'Lunas'
                    ? 'Lunas · Layak'
                    : 'Selesaikan Yuran'}
                </p>
              </div>
            </div>

            {/* Syllabus Focus Pills */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-red-100/65">
                <BookOpen className="h-3.5 w-3.5 text-[#DC2626] dark:text-red-300" />
                Silibus {activeParentPesilat.bengkung}:
              </span>
              {BENGKUNG_SYLLABUS[activeParentPesilat.bengkung].map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-red-200/70 bg-red-50/70 px-2.5 py-0.5 text-[11px] font-semibold text-red-800 dark:border-red-400/25 dark:bg-red-500/15 dark:text-red-200"
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Session Progress Bar */}
            <div className="mt-3 space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-red-200/75">
                <span>
                  Latihan dalam Bengkung {activeParentPesilat.bengkung}:{' '}
                  <strong className="text-slate-900 dark:text-red-50">
                    {readiness.sessionsCompleted} / {readiness.sessionsRequired} sesi
                  </strong>
                </span>
                <span>{readiness.sessionProgressPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-red-100 dark:bg-[#3A3340]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#F87171] transition-all duration-500"
                  style={{ width: `${readiness.sessionProgressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Read-only Monthly Ranking Board for Pesilat / Ibu Bapa */}
      <RankingSection
        controller={controller}
        readOnly
        highlightPesilatId={activeParentPesilat.id}
      />

      <PosterPreviewModal
        announcement={isPosterOpen && nearestEvent ? nearestEvent.event : null}
        onClose={() => setIsPosterOpen(false)}
      />
    </div>
  )
}
