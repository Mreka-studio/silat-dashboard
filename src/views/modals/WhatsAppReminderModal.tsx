import { useEffect, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { NativeModal } from '@/views/components/NativeModal'
import { notify } from '@/views/components/ToastHost'
import { ActionButton } from '@/views/components/UiControls'

export function WhatsAppReminderModal({ controller }: { controller: DashboardController }) {
  const {
    activeWhatsAppMember,
    setActiveWhatsAppMember,
    buildWhatsAppDraft,
    buildWhatsAppLink,
    handleMarkFeePaid,
  } = controller

  const [draftText, setDraftText] = useState('')

  useEffect(() => {
    if (activeWhatsAppMember) {
      setDraftText(buildWhatsAppDraft(activeWhatsAppMember))
    }
  }, [activeWhatsAppMember, buildWhatsAppDraft])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftText)
      notify.success('Mesej peringatan WhatsApp disalin')
    } catch {
      notify.info('Sila salin mesej daripada ruangan teks')
    }
  }

  return (
    <NativeModal
      open={Boolean(activeWhatsAppMember)}
      onClose={() => setActiveWhatsAppMember(null)}
      title="Peringatan Yuran WhatsApp"
      subtitle={
        activeWhatsAppMember
          ? `${activeWhatsAppMember.fullName} · RM${activeWhatsAppMember.monthlyFeeRM.toFixed(2)} (${activeWhatsAppMember.feeMonthLabel})`
          : undefined
      }
      maxWidthClass="max-w-xl"
    >
      {activeWhatsAppMember && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-red-200/70 bg-red-50/60 px-4 py-3 text-xs text-red-900 dark:border-red-400/25 dark:bg-red-500/15 dark:text-red-200">
            Penerima:{' '}
            <strong>
              {activeWhatsAppMember.guardianName ?? activeWhatsAppMember.fullName}
            </strong>{' '}
            (+{activeWhatsAppMember.phone})
          </div>

          <div>
            <label
              htmlFor="wa-draft-textarea"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              Draf Mesej (Boleh Sunting)
            </label>
            <textarea
              id="wa-draft-textarea"
              rows={9}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-red-200/70 bg-[#F8F9FA] p-3.5 text-sm leading-relaxed text-slate-900 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:focus:border-red-400 dark:focus:bg-[#18141B]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <ActionButton
              variant="outline"
              size="md"
              icon={<Check className="h-4 w-4" />}
              onClick={() => {
                handleMarkFeePaid(activeWhatsAppMember.id)
                setActiveWhatsAppMember(null)
              }}
            >
              Tandakan Lunas Terus
            </ActionButton>

            <div className="flex flex-wrap items-center gap-2">
              <ActionButton
                variant="soft"
                size="md"
                icon={<Copy className="h-4 w-4" />}
                onClick={handleCopy}
              >
                Salin Teks
              </ActionButton>

              <a
                href={buildWhatsAppLink(activeWhatsAppMember, draftText)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
              >
                <ExternalLink className="h-4 w-4" />
                Buka WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </NativeModal>
  )
}
