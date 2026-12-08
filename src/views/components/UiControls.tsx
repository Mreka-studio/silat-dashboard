import type { ButtonHTMLAttributes, ReactNode } from 'react'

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
