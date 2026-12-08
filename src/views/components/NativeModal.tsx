import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface NativeModalProps {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  maxWidthClass?: string
  children: ReactNode
}

/**
 * Accessible native <dialog> modal following Modern Web Guidance:
 * - Uses showModal() for top-layer, inert background, focus containment, and Esc dismissal
 * - Uses closedby="any" with Safari/older-browser pointer-outside fallback
 * - Uses overscroll-behavior: contain via CSS
 */
export function NativeModal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-2xl',
  children,
}: NativeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    // Fallback for browsers without native closedby="any" support (e.g., Safari)
    let cleanupFallback: (() => void) | undefined
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect()
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
      }
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e)
      }
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close()
        }
        pressedOutside = false
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      cleanupFallback?.()
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`silat-dialog ${maxWidthClass}`}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {open && (
        <div className="flex max-h-[88vh] flex-col overflow-hidden rounded-3xl border border-rose-200/80 bg-white shadow-[0_24px_70px_rgba(24,15,19,0.22)] dark:border-[#4A4250] dark:bg-[#28242B]">
          <div className="flex items-start justify-between gap-4 border-b border-rose-100/90 px-6 py-4 dark:border-[#3E3743]">
            <div className="min-w-0">
              <h1 id={titleId} className="text-lg font-bold tracking-tight text-slate-900 dark:text-rose-50">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-0.5 text-sm text-slate-500 dark:text-rose-200/70">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Tutup tetingkap"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-rose-200/70 bg-rose-50/70 text-rose-700 transition hover:bg-rose-100 hover:text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D6D] dark:border-[#3A2E33] dark:bg-[#2A2226] dark:text-rose-200 dark:hover:bg-[#352A30]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>
        </div>
      )}
    </dialog>
  )
}
