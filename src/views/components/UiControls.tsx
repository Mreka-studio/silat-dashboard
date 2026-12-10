import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'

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
