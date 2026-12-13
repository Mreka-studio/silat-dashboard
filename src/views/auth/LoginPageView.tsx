import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  Mail,
  Moon,
  Sun,
  UserCheck,
  Users,
} from 'lucide-react'
import clubLogo from '@/assets/club-logo.png'
import silatLoginImg from '@/assets/silat_login.gif'
import silatLoginDarkImg from '@/assets/silat_login_dark.gif'
import type { DashboardController } from '@/controllers/useDashboardController'
import { DUMMY_CREDENTIALS, type AuthPortalRole } from '@/models/authModel'
import { ActionButton, SegmentedTabs } from '@/views/components/UiControls'

export function LoginPageView({ controller }: { controller: DashboardController }) {
  const { meta, isDark, toggleTheme, handleLogin } = controller

  const [selectedRole, setSelectedRole] = useState<AuthPortalRole>('admin')
  const [identifier, setIdentifier] = useState('admin@silat.my')
  const [password, setPassword] = useState('admin123')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const activeLoginGif = isDark ? silatLoginDarkImg : silatLoginImg

  const handleRoleTabChange = (nextRole: AuthPortalRole) => {
    setSelectedRole(nextRole)
    const preset = DUMMY_CREDENTIALS.find((c) => c.role === nextRole)
    if (preset) {
      setIdentifier(preset.identifier)
      setPassword(preset.password)
      setErrorMessage(null)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    const result = handleLogin(identifier, password)
    if (!result.ok && result.error) {
      setErrorMessage(result.error)
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-white text-slate-900 transition-colors lg:h-dvh lg:overflow-hidden dark:bg-[#1F1D24] dark:text-red-50">
      {/* Full-Width Consistent Top Bar */}
      <header className="w-full shrink-0 border-b border-red-200/60 bg-white/95 backdrop-blur-md dark:border-[#3E3743] dark:bg-[#28242B]/95">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8 lg:py-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <img
              src={clubLogo}
              alt="Logo Kelab Silat Olahraga Gempur Khas"
              className="h-9 w-9 shrink-0 object-contain drop-shadow-xs sm:h-10 sm:w-10"
            />
            <div className="flex min-w-0 items-center gap-2">
              <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-white">
                {meta.name}
              </span>
              <span
                title="Mod Pratonton Sistem · Data contoh tempatan"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-300/80 bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500 dark:bg-amber-400" />
                Pratonton
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
            aria-pressed={isDark}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-red-200/80 bg-red-50/75 px-2.5 text-xs font-semibold text-red-900 transition hover:bg-red-100 sm:h-10 sm:px-3 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-red-100 dark:hover:bg-[#3E3744]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-300" />
                <span className="hidden sm:inline">Cerah</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#B91C1C]" />
                <span className="hidden sm:inline">Gelap</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Split Showcase (Desktop) / Compact Mobile-First Login */}
      <main className="mx-auto flex w-full max-w-5xl min-h-0 flex-1 items-start justify-center px-4 py-4 sm:px-6 lg:items-center lg:py-4">
        <div className="grid w-full max-w-md overflow-hidden bg-white lg:max-w-none lg:grid-cols-[1.05fr_1fr] lg:rounded-[28px] lg:border lg:border-red-200/70 lg:shadow-[0_18px_50px_rgba(24,15,19,0.08)] dark:bg-[#1F1D24] lg:dark:border-[#423A48] lg:dark:bg-[#28242B] lg:dark:shadow-[0_18px_50px_rgba(0,0,0,0.34)]">
          {/* Left Visual Showcase Panel — Desktop Only */}
          <div className="hidden flex-col justify-between gap-4 border-r border-red-100 bg-white p-6 lg:flex xl:p-7 dark:border-[#3E3743] dark:bg-[#28242B]">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200/80 bg-red-50 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-red-800 dark:border-red-400/30 dark:bg-red-500/20 dark:text-red-200">
                Seni Warisan Malaysia
              </span>
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 xl:text-[28px] dark:text-white">
                Urus Gelanggang Silat dengan Lebih Pantas &amp; Tersusun
              </h2>
              <p className="text-xs leading-relaxed text-slate-500 xl:text-sm dark:text-red-100/75">
                Rekod kehadiran QR bawah 2 saat, pantau yuran bulanan tanpa kekok, dan jejak kelayakan bengkung setiap pesilat.
              </p>
            </div>

            {/* Seamless Light / Dark Pixel-Art Showcase */}
            <div className="flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-white p-0 dark:bg-[#1F1D24]">
              <img
                src={activeLoginGif}
                alt="Animasi pixel art pesilat lelaki dan perempuan"
                style={{ imageRendering: 'pixelated' }}
                className="h-52 w-full object-contain xl:h-60"
              />
            </div>
          </div>

          {/* Right Auth Form Panel (Full-width compact experience on mobile, fits viewport on desktop) */}
          <div className="flex flex-col justify-center py-2 sm:p-6 lg:p-6 xl:p-8">
            {/* Compact Mobile Animated GIF Header */}
            <div className="mb-3 flex flex-col items-center lg:hidden">
              <div className="w-full overflow-hidden rounded-2xl bg-white p-0 dark:bg-[#1F1D24]">
                <img
                  src={activeLoginGif}
                  alt="Animasi pixel art pesilat lelaki dan perempuan"
                  style={{ imageRendering: 'pixelated' }}
                  className="mx-auto h-32 w-full max-w-[260px] object-contain sm:h-36 dark:[mask-image:radial-gradient(ellipse_90%_90%_at_50%_50%,black_72%,transparent_100%)]"
                />
              </div>
              <span className="mt-2 inline-flex items-center rounded-full border border-red-200/80 bg-red-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-800 dark:border-red-400/30 dark:bg-red-500/20 dark:text-red-200">
                Seni Warisan Malaysia
              </span>
            </div>

            <div className="text-center lg:text-left">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                Log Masuk Portal
              </h1>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-red-100/70">
                Masukkan akaun Jurulatih/Admin atau Pesilat/Ibu Bapa anda.
              </p>
            </div>

            {/* Quick Role Preset Switcher */}
            <div className="mt-4 flex justify-center lg:justify-start">
              <SegmentedTabs<AuthPortalRole>
                ariaLabel="Pilih jenis akaun demo"
                size="sm"
                value={selectedRole}
                onChange={handleRoleTabChange}
                options={[
                  { value: 'admin', label: 'Jurulatih / Admin' },
                  { value: 'parent', label: 'Pesilat / Ibu Bapa' },
                ]}
              />
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  E-mel atau Kod Ahli
                </label>
                <div className="relative mt-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-red-100/50" />
                  <input
                    id="login-identifier"
                    type="text"
                    required
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value)
                      setErrorMessage(null)
                    }}
                    placeholder="admin@silat.my atau waris@silat.my"
                    className="h-10 w-full rounded-xl border border-red-200/80 bg-[#F8F9FA] pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Kata Laluan
                </label>
                <div className="relative mt-1">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-red-100/50" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setErrorMessage(null)
                    }}
                    placeholder="••••••••"
                    className="h-10 w-full rounded-xl border border-red-200/80 bg-[#F8F9FA] pr-11 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan kata laluan' : 'Tunjuk kata laluan'}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:text-slate-700 dark:text-red-100/60 dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-2.5 text-xs font-medium text-red-800 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <ActionButton
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
                icon={<LogIn className="h-4 w-4" />}
              >
                Log Masuk
              </ActionButton>
            </form>

            {/* Dummy Credentials Quick Reference (2-column compact row on desktop) */}
            <div className="mt-4 space-y-2 border-t border-red-100/80 pt-4 dark:border-[#3E3743]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-red-100/55">
                Akses Pantas Pratonton (Klik untuk isi)
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {DUMMY_CREDENTIALS.map((cred) => {
                  const isSelected = identifier.trim().toLowerCase() === cred.identifier
                  return (
                    <button
                      key={cred.role}
                      type="button"
                      onClick={() => handleRoleTabChange(cred.role)}
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-left transition ${
                        isSelected
                          ? 'border-[#DC2626]/70 bg-red-50/75 dark:border-red-400/50 dark:bg-[#2C191B]'
                          : 'border-red-100 bg-[#FAFAFA] hover:border-red-200 dark:border-[#4A4250] dark:bg-[#332E37]'
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-100 text-[#B91C1C] dark:bg-red-500/20 dark:text-red-200">
                        {cred.role === 'admin' ? (
                          <UserCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Users className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                          {cred.label}
                        </p>
                        <p className="truncate font-mono text-[10px] text-slate-500 dark:text-red-100/70">
                          {cred.identifier}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-center px-4 py-3 text-xs text-slate-500 sm:px-6 dark:text-red-100/60">
        <span>
          {meta.name} · <strong className="text-red-800 dark:text-red-200">{meta.brandCredit}</strong>
        </span>
      </footer>
    </div>
  )
}
