import { Calendar, Download, MapPin } from 'lucide-react'
import type { Announcement } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton } from '@/views/components/UiControls'

interface PosterPreviewModalProps {
  announcement: Announcement | null
  onClose: () => void
}

export function PosterPreviewModal({ announcement, onClose }: PosterPreviewModalProps) {
  const handleDownload = () => {
    if (!announcement?.posterUrl) return
    const safeSlug = announcement.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const link = document.createElement('a')
    link.href = announcement.posterUrl
    link.download = `Poster-${safeSlug || 'acara'}.jpg`
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <NativeModal
      open={Boolean(announcement?.posterUrl)}
      onClose={onClose}
      title={announcement?.title ?? 'Poster Acara'}
      subtitle={announcement ? `${announcement.type} · ${announcement.dateLabel}` : undefined}
      maxWidthClass="max-w-xl"
    >
      {announcement?.posterUrl && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-red-200/70 bg-slate-100 dark:border-[#4A4250] dark:bg-[#1C1820]">
            <img
              src={announcement.posterUrl}
              alt={`Poster ${announcement.title}`}
              className="mx-auto max-h-[65vh] w-full object-contain"
            />
          </div>

          <div className="space-y-1.5 rounded-2xl border border-red-100/80 bg-[#FAFAFA] p-3.5 text-xs text-slate-600 dark:border-[#423A48] dark:bg-[#332E37] dark:text-red-100/80">
            <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-red-50">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#DC2626] dark:text-red-300" />
              <span>{announcement.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DC2626] dark:text-red-300" />
              <span>{announcement.location}</span>
            </div>
            {announcement.summary && (
              <p className="pt-1 leading-relaxed text-slate-600 dark:text-red-200/75">
                {announcement.summary}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-red-100/80 pt-3 dark:border-[#3E3743]">
            <ActionButton type="button" variant="outline" size="md" onClick={onClose}>
              Tutup
            </ActionButton>
            <ActionButton
              type="button"
              variant="primary"
              size="md"
              icon={<Download className="h-4 w-4" />}
              onClick={handleDownload}
            >
              Muat Turun Poster
            </ActionButton>
          </div>
        </div>
      )}
    </NativeModal>
  )
}
