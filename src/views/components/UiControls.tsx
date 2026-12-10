import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Calendar as CalendarIcon, Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

export type ButtonVariant = 'primary' | 'soft' | 'outline' | 'dark' | 'heroPrimary' | 'heroGhost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D95D6D] text-white shadow-xs hover:bg-[#C94C5C] active:bg-[#B84050] dark:bg-[#E87A88] dark:text-[#230B10] dark:hover:bg-[#F28E9B]',
  soft:
    'bg-rose-50 text-rose-800 border border-rose-200/80 hover:bg-rose-100/80 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/25 dark:hover:bg-rose-500/25',
  outline:
    'bg-white text-slate-700 border border-slate-200 hover:bg-rose-50/60 hover:border-rose-200 hover:text-rose-900 dark:bg-[#332E37] dark:text-rose-100 dark:border-[#4A4250] dark:hover:bg-[#3E3744] dark:hover:border-rose-400/45',
  dark:
    'bg-slate-900 text-white shadow-xs hover:bg-slate-800 dark:bg-rose-100 dark:text-[#1D1316] dark:hover:bg-white',
  heroPrimary:
    'bg-white text-[#9F2B3B] font-bold shadow-sm hover:bg-rose-50 active:bg-rose-100',
  heroGhost:
    'bg-white/15 text-white border border-white/25 hover:bg-white/22 backdrop-blur-xs',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-xl',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-11 px-5 text-sm gap-2 rounded-2xl',
}

export function ActionButton({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  type = 'button',
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center whitespace-nowrap font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D6D] disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  )
}

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

interface SegmentedTabsProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  size?: 'sm' | 'md'
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-2xl border border-rose-200/70 bg-rose-50/75 p-1 dark:border-[#4A4250] dark:bg-[#332E37]"
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`cursor-pointer whitespace-nowrap rounded-xl font-semibold transition ${
              size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
            } ${
              active
                ? 'bg-white text-[#9F2B3B] shadow-xs dark:bg-[#D95D6D] dark:text-white'
                : 'text-slate-600 hover:text-rose-900 dark:text-rose-200/75 dark:hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

export interface SelectOption<T extends string> {
  value: T
  label: string
}

interface StyledSelectProps<T extends string> {
  id?: string
  value: T
  onChange: (value: T) => void
  options: SelectOption<T>[]
  size?: 'sm' | 'md'
  className?: string
  ariaLabel?: string
}

export function StyledSelect<T extends string>({
  id,
  value,
  onChange,
  options,
  size = 'md',
  className = '',
  ariaLabel,
}: StyledSelectProps<T>) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const listboxId = useId()

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-rose-200/80 bg-[#F8F9FA] text-left font-medium text-slate-900 transition hover:border-rose-300 hover:bg-white focus-visible:border-[#D95D6D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D95D6D]/40 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-50 dark:hover:border-rose-400/50 dark:hover:bg-[#3A3440] ${
          size === 'sm' ? 'h-9 px-3 text-xs' : 'h-10 px-3.5 text-sm'
        } ${open ? 'border-[#D95D6D] bg-white ring-2 ring-[#D95D6D]/15 dark:border-rose-400' : ''}`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-rose-500 transition-transform duration-150 dark:text-rose-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute right-0 left-0 z-50 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-rose-200/80 bg-white p-1.5 shadow-[0_14px_36px_rgba(24,15,19,0.14)] dark:border-[#4A4250] dark:bg-[#28242B] dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value)
                    setOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition ${
                    size === 'sm' ? 'text-xs' : 'text-sm'
                  } ${
                    isSelected
                      ? 'bg-rose-50 font-bold text-[#9F2B3B] dark:bg-rose-500/20 dark:text-rose-100'
                      : 'font-medium text-slate-700 hover:bg-rose-50/60 hover:text-slate-900 dark:text-rose-100/85 dark:hover:bg-[#332E37] dark:hover:text-white'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-[#D95D6D] dark:text-rose-300" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

const MALAY_MONTH_NAMES = [
  'Januari',
  'Februari',
  'Mac',
  'April',
  'Mei',
  'Jun',
  'Julai',
  'Ogos',
  'September',
  'Oktober',
  'November',
  'Disember',
]

const MALAY_WEEKDAYS = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd']

function parseIsoDateLocal(iso: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split('-').map(Number)
    return new Date(y, m - 1, d)
  }
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

function formatIsoLocal(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  return `${year}-${m}-${d}`
}

interface StyledDatePickerProps {
  id?: string
  value: string // YYYY-MM-DD
  onChange: (isoDate: string) => void
  className?: string
}

export function StyledDatePicker({ id, value, onChange, className = '' }: StyledDatePickerProps) {
  const [open, setOpen] = useState(false)
  const selected = parseIsoDateLocal(value)
  const [viewYear, setViewYear] = useState(selected.getFullYear())
  const [viewMonth, setViewMonth] = useState(selected.getMonth())
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const d = parseIsoDateLocal(value)
    setViewYear(d.getFullYear())
    setViewMonth(d.getMonth())
  }, [value])

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1)
  // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const cells: Array<{ day: number | null; iso?: string }> = []
  for (let i = 0; i < startOffset; i++) cells.push({ day: null })
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ day, iso: formatIsoLocal(viewYear, viewMonth, day) })
  }

  const today = new Date()
  const todayIso = formatIsoLocal(today.getFullYear(), today.getMonth(), today.getDate())

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((y) => y - 1)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((y) => y + 1)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const displayLabel = `${selected.getDate()} ${MALAY_MONTH_NAMES[selected.getMonth()]} ${selected.getFullYear()}`

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-rose-200/80 bg-[#F8F9FA] px-3.5 text-left text-sm font-medium text-slate-900 transition hover:border-rose-300 hover:bg-white focus-visible:border-[#D95D6D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D95D6D]/40 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-50 dark:hover:border-rose-400/50 dark:hover:bg-[#3A3440] ${
          open ? 'border-[#D95D6D] bg-white ring-2 ring-[#D95D6D]/15 dark:border-rose-400' : ''
        }`}
      >
        <span className="truncate">{displayLabel}</span>
        <CalendarIcon className="h-4 w-4 shrink-0 text-[#D95D6D] dark:text-rose-300" />
      </button>

      {open && (
        <div className="absolute left-0 z-50 mt-1.5 w-[280px] rounded-2xl border border-rose-200/80 bg-white p-3.5 shadow-[0_16px_40px_rgba(24,15,19,0.16)] dark:border-[#4A4250] dark:bg-[#28242B] dark:shadow-[0_16px_40px_rgba(0,0,0,0.48)]">
          {/* Month / Year Header */}
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Bulan sebelumnya"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-rose-100 bg-rose-50/60 text-rose-800 transition hover:bg-rose-100 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-200 dark:hover:bg-[#3E3744]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {MALAY_MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Bulan seterusnya"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-rose-100 bg-rose-50/60 text-rose-800 transition hover:bg-rose-100 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-200 dark:hover:bg-[#3E3744]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 pb-1 text-center text-[11px] font-bold text-slate-400 dark:text-rose-100/55">
            {MALAY_WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-1">
            {cells.map((cell, idx) => {
              if (!cell.day || !cell.iso) {
                return <span key={`empty-${idx}`} className="h-8 w-8" />
              }
              const isSelected = cell.iso === value
              const isToday = cell.iso === todayIso
              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => {
                    onChange(cell.iso!)
                    setOpen(false)
                  }}
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[#D95D6D] font-bold text-white shadow-xs dark:bg-[#E87A88] dark:text-[#230B10]'
                      : isToday
                        ? 'border border-[#D95D6D]/60 bg-rose-50 text-[#9F2B3B] dark:border-rose-400/60 dark:bg-rose-500/20 dark:text-rose-100'
                        : 'text-slate-700 hover:bg-rose-50 hover:text-rose-900 dark:text-rose-100/85 dark:hover:bg-[#332E37]'
                  }`}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>

          {/* Footer Quick Today */}
          <div className="mt-2.5 flex items-center justify-between border-t border-rose-100/80 pt-2.5 dark:border-[#3E3743]">
            <button
              type="button"
              onClick={() => {
                onChange(todayIso)
                setOpen(false)
              }}
              className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold text-[#C94C5C] transition hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/15"
            >
              Hari Ini
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 dark:text-rose-100/65 dark:hover:bg-[#332E37]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
