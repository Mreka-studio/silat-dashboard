import type { ReactNode } from 'react'
import { LogOut, Moon, QrCode, RotateCcw, Shield, Sun, UserPlus, Wallet } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { ActionButton } from '@/views/components/UiControls'

interface AppShellProps {
  controller: DashboardController
  children: ReactNode
}

export function AppShell({ controller, children }: AppShellProps) {
  const {
    meta,
    authSession,
    handleLogout,
    portal,
    navigateToPortal,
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

  const isSingleViewport = portal === 'parent'

  return (
    <div
      className={`flex min-h-screen w-full flex-col overflow-x-clip bg-[#F8F9FA] text-slate-900 transition-colors dark:bg-[#1C191E] dark:text-rose-50 ${
        isSingleViewport ? 'lg:h-dvh lg:overflow-hidden' : ''
      }`}
    >
      {/* Subtle red-pastel atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_70%_55%_at_16%_0%,rgba(232,122,136,0.13),transparent_70%),radial-gradient(ellipse_60%_50%_at_86%_0%,rgba(251,191,199,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_16%_0%,rgba(232,122,136,0.16),transparent_70%),radial-gradient(ellipse_60%_50%_at_86%_0%,rgba(190,82,98,0.14),transparent_70%)]"
      />

      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-30 w-full border-b border-rose-200/60 bg-white/95 backdrop-blur-md dark:border-[#3E3743] dark:bg-[#28242B]/95">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8 lg:py-3">
          {/* Desktop: Balanced 3-Zone Header (Brand | Center Actions | Right Utilities) */}
          <div className="flex w-full items-center justify-between gap-2 sm:gap-4">
            {/* Left Zone: Brand Identity (shrinkable on narrow phones) */}
            <button
              type="button"
              onClick={() => (portal === 'admin' ? handleOpenAdminHome() : navigateToPortal('parent'))}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left transition hover:opacity-90 sm:gap-3 lg:flex-initial"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D95D6D] to-[#B63D4E] text-white shadow-sm sm:h-10 sm:w-10 sm:rounded-2xl">
                <Shield className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-rose-50">
                    {meta.name}
                  </span>
                  {portal === 'parent' && (
                    <span className="hidden rounded-full border border-rose-200/80 bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 sm:inline-flex dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200">
                      Portal Pesilat / Ibu Bapa
                    </span>
                  )}
                </div>
                <p className="truncate text-[11px] font-medium text-slate-500 sm:text-xs dark:text-rose-200/65">
                  {meta.branchName} · {meta.currentMonthLabel}
                </p>
              </div>
            </button>

            {/* Center Zone: Desktop Admin Navigation & Operational Actions */}
            {portal === 'admin' && (
              <nav
                aria-label="Navigasi utama admin"
                className="hidden items-center gap-2 lg:flex"
              >
                <ActionButton
                  variant={adminPage === 'utama' ? 'primary' : 'soft'}
                  size="md"
                  icon={<QrCode className="h-4 w-4" />}
                  onClick={() => setIsCheckInOpen(true)}
                >
                  Rekod Kehadiran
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
                  icon={<UserPlus className="h-4 w-4" />}
                  onClick={() => setIsRegisterOpen(true)}
                >
                  Daftar Pesilat
                </ActionButton>
              </nav>
            )}

            {/* Right Zone: Theme Toggle & Logout Utilities */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {/* Light / Dark Theme Toggle Button */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
                aria-pressed={isDark}
                title={isDark ? 'Mod Cerah' : 'Mod Gelap'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-200/80 bg-rose-50/75 text-xs font-semibold text-rose-900 transition hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D6D] sm:h-10 sm:w-auto sm:px-3 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-100 dark:hover:bg-[#3E3744]"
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

              {/* Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log keluar"
                title={authSession ? `Log keluar (${authSession.displayName})` : 'Log keluar'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50/60 hover:text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D6D] sm:h-10 sm:w-auto sm:px-3 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-100 dark:hover:bg-[#3E3744]"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden md:inline">Log Keluar</span>
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Admin Quick Action Bar (clean 3-column strip, zero awkward wrapping) */}
          {portal === 'admin' && (
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-rose-100/80 pt-2.5 sm:gap-2 lg:hidden dark:border-[#3E3743]">
              <ActionButton
                variant={adminPage === 'utama' ? 'primary' : 'soft'}
                size="sm"
                className="w-full px-2"
                icon={<QrCode className="h-3.5 w-3.5" />}
                onClick={() => setIsCheckInOpen(true)}
              >
                Hadir
              </ActionButton>

              <ActionButton
                variant={adminPage === 'yuran' ? 'primary' : 'soft'}
                size="sm"
                className="w-full px-2"
                icon={<Wallet className="h-3.5 w-3.5" />}
                onClick={adminPage === 'yuran' ? handleOpenAdminHome : handleFocusPendingFees}
                aria-current={adminPage === 'yuran' ? 'page' : undefined}
              >
                Yuran ({metrics.pendingFeeCount})
              </ActionButton>

              <ActionButton
                variant="outline"
                size="sm"
                className="w-full px-2"
                icon={<UserPlus className="h-3.5 w-3.5" />}
                onClick={() => setIsRegisterOpen(true)}
              >
                Daftar
              </ActionButton>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-8 ${
          isSingleViewport ? 'lg:min-h-0 lg:py-4' : 'lg:py-6'
        }`}
      >
        {children}
      </main>

      {/* Footer with Brand Credit */}
      <footer
        className={`shrink-0 border-t border-rose-200/60 bg-white/80 dark:border-[#3E3743] dark:bg-[#28242B]/85 ${
          isSingleViewport ? 'mt-4 lg:mt-0' : 'mt-10'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-rose-100/70 ${
            isSingleViewport ? 'py-3 lg:py-2.5' : 'py-5'
          }`}
        >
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
