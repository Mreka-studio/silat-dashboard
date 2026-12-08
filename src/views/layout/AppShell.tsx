import type { ReactNode } from 'react'
import { Moon, QrCode, RotateCcw, Shield, Sun, UserPlus, Wallet } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import type { UserRole } from '@/models/types'
import { ActionButton, SegmentedTabs } from '@/views/components/UiControls'

interface AppShellProps {
  controller: DashboardController
  children: ReactNode
}

export function AppShell({ controller, children }: AppShellProps) {
  const {
    meta,
    role,
    setRole,
    adminPage,
    metrics,
    isDark,
    toggleTheme,
    setIsCheckInOpen,
    handleFocusPendingFees,
    handleOpenAdminHome,
    setIsRegisterOpen,
    handleResetDemo,
  } = controller

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 transition-colors dark:bg-[#1C191E] dark:text-rose-50">
      {/* Subtle red-pastel atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_70%_55%_at_16%_0%,rgba(232,122,136,0.13),transparent_70%),radial-gradient(ellipse_60%_50%_at_86%_0%,rgba(251,191,199,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_16%_0%,rgba(232,122,136,0.16),transparent_70%),radial-gradient(ellipse_60%_50%_at_86%_0%,rgba(190,82,98,0.14),transparent_70%)]"
      />

      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-rose-200/60 bg-white/90 backdrop-blur-md dark:border-[#3E3743] dark:bg-[#28242B]/92">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Identity (clickable to return to Utama) */}
          <button
            type="button"
            onClick={handleOpenAdminHome}
            className="flex cursor-pointer items-center gap-3 text-left transition hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D95D6D] to-[#B63D4E] text-white shadow-sm">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-rose-50">
                {meta.name}
              </span>
              <p className="text-xs font-medium text-slate-500 dark:text-rose-200/65">
                {meta.branchName} · {meta.currentMonthLabel}
              </p>
            </div>
          </button>

          {/* Role Switcher */}
          <div className="order-3 w-full sm:order-2 sm:w-auto">
            <SegmentedTabs<UserRole>
              ariaLabel="Tukar peranan paparan"
              value={role}
              onChange={setRole}
              options={[
                { value: 'jurulatih_admin', label: 'Jurulatih / Admin' },
                { value: 'pesilat_parent', label: 'Pesilat / Ibu Bapa' },
              ]}
            />
          </div>

          {/* Right Quick Actions + Light/Dark Theme Toggle */}
          <div className="order-2 flex items-center gap-2 sm:order-3">
            {role === 'jurulatih_admin' && (
              <>
                <ActionButton
                  variant="primary"
                  size="md"
                  icon={<QrCode className="h-4 w-4" />}
                  onClick={() => setIsCheckInOpen(true)}
                >
                  <span className="hidden md:inline">Rekod Kehadiran</span>
                  <span className="md:hidden">Hadir</span>
                </ActionButton>

                <ActionButton
                  variant={adminPage === 'yuran' ? 'primary' : 'soft'}
                  size="md"
                  icon={<Wallet className="h-4 w-4" />}
                  onClick={adminPage === 'yuran' ? handleOpenAdminHome : handleFocusPendingFees}
                  aria-current={adminPage === 'yuran' ? 'page' : undefined}
                >
                  Yuran ({metrics.pendingFeeCount})
                </ActionButton>

                <ActionButton
                  variant="outline"
                  size="md"
                  className="hidden sm:inline-flex"
                  icon={<UserPlus className="h-4 w-4" />}
                  onClick={() => setIsRegisterOpen(true)}
                >
                  Daftar Pesilat
                </ActionButton>
              </>
            )}

            {/* Light / Dark Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
              aria-pressed={isDark}
              title={isDark ? 'Mod Cerah' : 'Mod Gelap'}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200/80 bg-rose-50/75 px-3 text-xs font-semibold text-rose-900 transition hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D6D] dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-100 dark:hover:bg-[#3E3744]"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4 text-amber-300" />
                  <span className="hidden xl:inline">Cerah</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#C94C5C]" />
                  <span className="hidden xl:inline">Gelap</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>

      {/* Footer with Brand Credit */}
      <footer className="mt-10 border-t border-rose-200/60 bg-white/80 dark:border-[#3E3743] dark:bg-[#28242B]/85">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-rose-100/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-rose-50">{meta.name}</span>
            <span>·</span>
            <span>{meta.branchName}</span>
            <span>·</span>
            <span className="rounded-full border border-rose-200/80 bg-rose-50 px-2.5 py-0.5 font-semibold text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200">
              {meta.brandCredit}
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50/60 hover:text-rose-900 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-100/85 dark:hover:bg-[#3E3744]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Tetap Semula Data Demo
          </button>
        </div>
      </footer>
    </div>
  )
}
