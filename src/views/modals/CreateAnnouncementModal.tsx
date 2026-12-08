import { useState, type FormEvent } from 'react'
import { CalendarPlus } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import type { Announcement } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton } from '@/views/components/UiControls'

const EVENT_TYPES: Announcement['type'][] = [
  'Ujian Bengkung',
  'Kejohanan',
  'Majlis',
  'Notis Gelanggang',
]

export function CreateAnnouncementModal({ controller }: { controller: DashboardController }) {
  const { isCreateEventOpen, setIsCreateEventOpen, handleCreateAnnouncement } = controller

  const [type, setType] = useState<Announcement['type']>('Ujian Bengkung')
  const [title, setTitle] = useState('')
  const [dateLabel, setDateLabel] = useState('')
  const [location, setLocation] = useState('')
  const [summary, setSummary] = useState('')
  const [highlight, setHighlight] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !dateLabel.trim() || !location.trim()) return

    handleCreateAnnouncement({
      type,
      title,
      dateLabel,
      location,
      summary: summary.trim() || 'Maklumat lanjut akan dimaklumkan oleh jurulatih gelanggang.',
      highlight,
    })

    setType('Ujian Bengkung')
    setTitle('')
    setDateLabel('')
    setLocation('')
    setSummary('')
    setHighlight(false)
  }

  const inputClass =
    'mt-1.5 h-10 w-full rounded-xl border border-rose-200/70 bg-[#F8F9FA] px-3.5 text-sm text-slate-900 focus:border-[#D95D6D] focus:bg-white focus:outline-none dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-50 dark:placeholder:text-rose-100/50'

  return (
    <NativeModal
      open={isCreateEventOpen}
      onClose={() => setIsCreateEventOpen(false)}
      title="Cipta Acara / Pengumuman Baharu"
      subtitle="Paparkan ujian bengkung, kejohanan, majlis atau notis penting kepada semua ahli."
      maxWidthClass="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ev-type"
              className="block text-xs font-bold text-slate-700 dark:text-rose-100"
            >
              Kategori Acara
            </label>
            <select
              id="ev-type"
              value={type}
              onChange={(e) => setType(e.target.value as Announcement['type'])}
              className={inputClass}
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ev-date"
              className="block text-xs font-bold text-slate-700 dark:text-rose-100"
            >
              Tarikh &amp; Masa *
            </label>
            <input
              id="ev-date"
              type="text"
              required
              value={dateLabel}
              onChange={(e) => setDateLabel(e.target.value)}
              placeholder="cth: Ahad, 27 Disember 2026 · 8:30 PG"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="ev-title"
            className="block text-xs font-bold text-slate-700 dark:text-rose-100"
          >
            Tajuk Acara *
          </label>
          <input
            id="ev-title"
            type="text"
            required
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="cth: Latihan Gabungan & Demo Silat Komuniti"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="ev-location"
            className="block text-xs font-bold text-slate-700 dark:text-rose-100"
          >
            Lokasi *
          </label>
          <input
            id="ev-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="cth: Dewan Utama Gelanggang Seri Petaling"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="ev-summary"
            className="block text-xs font-bold text-slate-700 dark:text-rose-100"
          >
            Ringkasan / Maklumat Tambahan
          </label>
          <textarea
            id="ev-summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Nyatakan syarat penyertaan, pakaian atau nota penting untuk pesilat & ibu bapa..."
            className="mt-1.5 w-full rounded-xl border border-rose-200/70 bg-[#F8F9FA] p-3.5 text-sm text-slate-900 focus:border-[#D95D6D] focus:bg-white focus:outline-none dark:border-[#4A4250] dark:bg-[#332E37] dark:text-rose-50 dark:placeholder:text-rose-100/50"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-rose-100/85">
          <input
            type="checkbox"
            checked={highlight}
            onChange={(e) => setHighlight(e.target.checked)}
            className="h-4 w-4 rounded border-rose-300 accent-[#D95D6D]"
          />
          Serlahkan sebagai acara utama di papan pemuka
        </label>

        <div className="flex items-center justify-end gap-2 border-t border-rose-100/80 pt-4 dark:border-[#3E3743]">
          <ActionButton
            type="button"
            variant="outline"
            size="md"
            onClick={() => setIsCreateEventOpen(false)}
          >
            Batal
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            size="md"
            icon={<CalendarPlus className="h-4 w-4" />}
          >
            Simpan Acara
          </ActionButton>
        </div>
      </form>
    </NativeModal>
  )
}
