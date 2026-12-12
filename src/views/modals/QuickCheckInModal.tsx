import { CheckCircle2, QrCode, ScanLine, Search, Users } from 'lucide-react'
import { useAttendanceController, type CheckInMode } from '@/controllers/useAttendanceController'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BengkungBadge } from '@/views/components/BengkungBadge'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton, SegmentedTabs } from '@/views/components/UiControls'

export function QuickCheckInModal({ controller }: { controller: DashboardController }) {
  const {
    isCheckInOpen,
    setIsCheckInOpen,
    tonightsSession,
    pesilatList,
    metrics,
    handleToggleCheckIn,
  } = controller

  const attendance = useAttendanceController(pesilatList)

  return (
    <NativeModal
      open={isCheckInOpen}
      onClose={() => setIsCheckInOpen(false)}
      title="Rekod Kehadiran — Sesi Malam Ini"
      subtitle={`${tonightsSession.dateLabel} · ${metrics.checkedInCount}/${metrics.totalActive} ahli hadir (${metrics.attendanceRate}%)`}
    >
      <div className="space-y-4">
        {/* Mode Switcher: 1-Tap Roll-Call vs QR Scan */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedTabs<CheckInMode>
            ariaLabel="Pilih kaedah rekod kehadiran"
            value={attendance.mode}
            onChange={attendance.setMode}
            options={[
              { value: 'roll_call', label: 'Sentuh Pantas (Roll-Call)' },
              { value: 'qr_scan', label: 'Imbas Kad QR' },
            ]}
          />

          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-500/15 dark:text-red-200">
            {metrics.checkedInCount} / {metrics.totalActive} Hadir
          </span>
        </div>

        {attendance.mode === 'roll_call' ? (
          <div className="space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-red-200/50" />
              <input
                type="search"
                autoFocus
                value={attendance.rollSearch}
                onChange={(e) => attendance.setRollSearch(e.target.value)}
                placeholder="Cari nama pesilat atau kod ahli..."
                className="h-11 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
              />
            </div>

            <div className="max-h-[46vh] space-y-2 overflow-y-auto pr-1">
              {attendance.filteredRollCall.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleToggleCheckIn(member.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                    member.checkedInTonight
                      ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/60 dark:bg-emerald-950/35'
                      : 'border-red-100 bg-white hover:border-red-300 hover:bg-red-50/40 dark:border-[#4A4250] dark:bg-[#332E37] dark:hover:border-red-400/50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold text-slate-900 dark:text-red-50">
                        {member.fullName}
                      </span>
                      <BengkungBadge level={member.bengkung} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-red-200/60">
                      {member.memberCode}
                      {member.checkedInTonight && member.lastCheckInTime
                        ? ` · Direkod pada ${member.lastCheckInTime}`
                        : ' · Ketik untuk tanda hadir'}
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
                      member.checkedInTonight
                        ? 'bg-emerald-600 text-white'
                        : 'bg-red-50 text-red-800 dark:bg-red-500/20 dark:text-red-200'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {member.checkedInTonight ? 'Hadir' : 'Tanda'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Simulated Camera / QR Scanner Frame */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] p-6 text-center text-white">
              <div className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-red-200/70 bg-white/10">
                <ScanLine className="h-12 w-12 animate-pulse text-red-100" />
                <span className="mt-2 text-[11px] font-semibold text-red-50">
                  Sedia Mengimbas QR
                </span>
              </div>
              <p className="mt-3 text-xs text-red-50/90">
                Halakan kamera ke <strong>Kad Ahli Digital</strong> pesilat atau masukkan kod ahli di bawah.
              </p>
              <div className="mt-4 flex justify-center">
                <ActionButton
                  variant="heroPrimary"
                  size="md"
                  icon={<QrCode className="h-4 w-4" />}
                  onClick={attendance.simulateQuickQrScan}
                >
                  Simulasi Imbasan QR Seterusnya
                </ActionButton>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                attendance.submitQrScan(attendance.qrInput)
              }}
              className="flex flex-wrap gap-2"
            >
              <input
                type="text"
                value={attendance.qrInput}
                onChange={(e) => attendance.setQrInput(e.target.value)}
                placeholder="Masukkan kod ahli cth: SPGS-26-103"
                aria-label="Kod Ahli Digital"
                className="h-10 min-w-0 flex-1 rounded-xl border border-red-200/80 bg-[#F8F9FA] px-4 text-sm uppercase text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
              />
              <ActionButton
                type="submit"
                variant="primary"
                size="md"
                icon={<Users className="h-4 w-4" />}
              >
                Sahkan Kod
              </ActionButton>
            </form>

            {attendance.lastScanned && (
              <div
                className={`rounded-2xl border p-3.5 text-sm font-medium ${
                  attendance.lastScanned.status === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : attendance.lastScanned.status === 'already'
                      ? 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-200'
                      : 'border-red-200 bg-red-50 text-red-900 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-200'
                }`}
              >
                {attendance.lastScanned.message}
              </div>
            )}
          </div>
        )}
      </div>
    </NativeModal>
  )
}
