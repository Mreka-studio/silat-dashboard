import { useEffect, useState, type FormEvent } from 'react'
import { CalendarPlus, Save } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { formatMalayDateLabel, resolveAnnouncementDate } from '@/models/eventDateModel'
import type { Announcement } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton, StyledDatePicker, StyledSelect } from '@/views/components/UiControls'

const EVENT_TYPES: Announcement['type'][] = [
  'Ujian Bengkung',
  'Kejohanan',
  'Majlis',
  'Notis Gelanggang',
]

function toIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function CreateAnnouncementModal({ controller }: { controller: DashboardController }) {
  const {
    isCreateEventOpen,
    editingAnnouncement,
    handleCloseAnnouncementModal,
    handleCreateAnnouncement,
    handleUpdateAnnouncement,
  } = controller

  const isEditing = Boolean(editingAnnouncement)

  const [type, setType] = useState<Announcement['type']>('Ujian Bengkung')
  const [title, setTitle] = useState('')
  const [eventDate, setEventDate] = useState(() => toIsoDate(new Date()))
  const [timeLabel, setTimeLabel] = useState('8:30 MLM')
  const [location, setLocation] = useState('')
  const [summary, setSummary] = useState('')
  const [highlight, setHighlight] = useState(false)

  useEffect(() => {
    if (!isCreateEventOpen) return
    if (editingAnnouncement) {
      const resolved = resolveAnnouncementDate(editingAnnouncement)
      setType(editingAnnouncement.type)
      setTitle(editingAnnouncement.title)
      setEventDate(
        editingAnnouncement.eventDate || (resolved ? toIsoDate(resolved) : toIsoDate(new Date())),
      )
      setTimeLabel(
        editingAnnouncement.timeLabel ??
          editingAnnouncement.dateLabel.split('·')[1]?.trim() ??
          '',
      )
      setLocation(editingAnnouncement.location)
      setSummary(editingAnnouncement.summary)
      setHighlight(Boolean(editingAnnouncement.highlight))
    } else {
      setType('Ujian Bengkung')
      setTitle('')
      setEventDate(toIsoDate(new Date()))
      setTimeLabel('8:30 MLM')
      setLocation('')
      setSummary('')
      setHighlight(false)
    }
  }, [isCreateEventOpen, editingAnnouncement])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !eventDate || !location.trim()) return

    const dateLabel = formatMalayDateLabel(eventDate, timeLabel)
    const payload = {
      type,
      title,
      eventDate,
      timeLabel,
      dateLabel,
      location,
      summary: summary.trim() || 'Maklumat lanjut akan dimaklumkan oleh jurulatih gelanggang.',
      highlight,
    }

    if (editingAnnouncement) {
      handleUpdateAnnouncement(editingAnnouncement.id, payload)
    } else {
      handleCreateAnnouncement(payload)
    }
  }

  const inputClass =
    'mt-1.5 h-10 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]'

  return (
    <NativeModal
      open={isCreateEventOpen}
      onClose={handleCloseAnnouncementModal}
      title={isEditing ? 'Sunting Acara / Pengumuman' : 'Cipta Acara / Pengumuman Baharu'}
      subtitle={
        isEditing
          ? 'Kemas kini maklumat acara. Acara bertarikh paling hampir akan dipaparkan secara automatik di bahagian atas.'
          : 'Acara bertarikh paling hampir akan dipaparkan secara automatik pada kad utama.'
      }
      maxWidthClass="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="ev-type"
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
          >
            Kategori Acara
          </label>
          <StyledSelect<Announcement['type']>
            id="ev-type"
            value={type}
            onChange={setType}
            className="mt-1.5"
            options={EVENT_TYPES.map((t) => ({ value: t, label: t }))}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ev-date"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              Tarikh Acara *
            </label>
            <StyledDatePicker
              id="ev-date"
              value={eventDate}
              onChange={setEventDate}
              className="mt-1.5"
            />
          </div>

          <div>
            <label
              htmlFor="ev-time"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              Masa (Pilihan)
            </label>
            <input
              id="ev-time"
              type="text"
              value={timeLabel}
              onChange={(e) => setTimeLabel(e.target.value)}
              placeholder="cth: 8:30 MLM atau 8:00 PG"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="ev-title"
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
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
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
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
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
          >
            Ringkasan / Maklumat Tambahan
          </label>
          <textarea
            id="ev-summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Nyatakan syarat penyertaan, pakaian atau nota penting untuk pesilat & ibu bapa..."
            className="mt-1.5 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-red-100/85">
          <input
            type="checkbox"
            checked={highlight}
            onChange={(e) => setHighlight(e.target.checked)}
            className="h-4 w-4 rounded border-red-300 accent-[#DC2626]"
          />
          Serlahkan sebagai acara utama di papan pemuka
        </label>

        <div className="flex items-center justify-end gap-2 border-t border-red-100/80 pt-4 dark:border-[#3E3743]">
          <ActionButton
            type="button"
            variant="outline"
            size="md"
            onClick={handleCloseAnnouncementModal}
          >
            Batal
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            size="md"
            icon={isEditing ? <Save className="h-4 w-4" /> : <CalendarPlus className="h-4 w-4" />}
          >
            {isEditing ? 'Simpan Perubahan' : 'Simpan Acara'}
          </ActionButton>
        </div>
      </form>
    </NativeModal>
  )
}
