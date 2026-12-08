import { useSyncExternalStore } from 'react'
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'

type ToastTone = 'success' | 'info' | 'warning' | 'error'

interface ToastItem {
  id: string
  tone: ToastTone
  title: string
  description?: string
}

type Listener = () => void

let toasts: ToastItem[] = []
const listeners = new Set<Listener>()

function emit() {
  for (const listener of listeners) listener()
}

function pushToast(tone: ToastTone, title: string, description?: string) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  toasts = [...toasts.slice(-3), { id, tone, title, description }]
  emit()
  window.setTimeout(() => {
    dismissToast(id)
  }, 3600)
}

export function dismissToast(id: string) {
  toasts = toasts.filter((t) => t.id !== id)
  emit()
}

export const notify = {
  success: (title: string, opts?: { description?: string }) =>
    pushToast('success', title, opts?.description),
  info: (title: string, opts?: { description?: string }) =>
    pushToast('info', title, opts?.description),
  warning: (title: string, opts?: { description?: string }) =>
    pushToast('warning', title, opts?.description),
  error: (title: string, opts?: { description?: string }) =>
    pushToast('error', title, opts?.description),
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return toasts
}

const TONE_ICON = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
}

const TONE_STYLE: Record<ToastTone, string> = {
  success: 'border-emerald-200/90 bg-white text-slate-900 dark:border-emerald-900/70 dark:bg-[#221C1F] dark:text-rose-50',
  info: 'border-rose-200/90 bg-white text-slate-900 dark:border-rose-900/70 dark:bg-[#221C1F] dark:text-rose-50',
  warning: 'border-amber-200/90 bg-white text-slate-900 dark:border-amber-900/70 dark:bg-[#221C1F] dark:text-rose-50',
  error: 'border-rose-300 bg-white text-slate-900 dark:border-rose-800 dark:bg-[#221C1F] dark:text-rose-50',
}

const TONE_ICON_COLOR: Record<ToastTone, string> = {
  success: 'text-emerald-600 dark:text-emerald-400',
  info: 'text-rose-500 dark:text-rose-300',
  warning: 'text-amber-600 dark:text-amber-400',
  error: 'text-rose-600 dark:text-rose-400',
}

export function ToastHost() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  if (items.length === 0) return null

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(92vw,360px)] flex-col gap-2"
    >
      {items.map((item) => {
        const Icon = TONE_ICON[item.tone]
        return (
          <div
            key={item.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-3.5 shadow-[0_12px_32px_rgba(24,15,19,0.14)] transition ${TONE_STYLE[item.tone]}`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${TONE_ICON_COLOR[item.tone]}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-rose-200/70">
                  {item.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              aria-label="Tutup notifikasi"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-rose-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
