import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react'
import { CalendarPlus, ImagePlus, RefreshCw, Save, Trash2 } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { formatMalayDateLabel, parseTypedEventDate } from '@/models/eventDateModel'
import { processPosterImageFile } from '@/models/imageUtils'
import type { Announcement } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton, StyledSelect } from '@/views/components/UiControls'

const EVENT_TYPES: Announcement['type'][] = [
  'Ujian Bengkung',
  'Kejohanan',
  'Majlis',
  'Notis Gelanggang',
]

function formatDefaultTodayText(): string {
  return new Date().toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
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
  const [dateInput, setDateInput] = useState(() => formatDefaultTodayText())
  const [timeLabel, setTimeLabel] = useState('8:30 MLM')
  const [location, setLocation] = useState('')
  const [summary, setSummary] = useState('')
  const [posterUrl, setPosterUrl] = useState<string | undefined>(undefined)
  const [posterError, setPosterError] = useState<string | null>(null)
  const [isProcessingPoster, setIsProcessingPoster] = useState(false)
  const [isDraggingPoster, setIsDraggingPoster] = useState(false)
  const [highlight, setHighlight] = useState(false)
  const posterInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isCreateEventOpen) return
    setPosterError(null)
    setIsDraggingPoster(false)
    if (editingAnnouncement) {
      setType(editingAnnouncement.type)
      setTitle(editingAnnouncement.title)
      setDateInput(
        editingAnnouncement.dateLabel.split('·')[0]?.trim() ||
          editingAnnouncement.eventDate ||
          formatDefaultTodayText(),
      )
      setTimeLabel(
        editingAnnouncement.timeLabel ??
          editingAnnouncement.dateLabel.split('·')[1]?.trim() ??
          '',
      )
      setLocation(editingAnnouncement.location)
      setSummary(editingAnnouncement.summary)
      setPosterUrl(editingAnnouncement.posterUrl)
      setHighlight(Boolean(editingAnnouncement.highlight))
    } else {
      setType('Ujian Bengkung')
      setTitle('')
      setDateInput(formatDefaultTodayText())
      setTimeLabel('8:30 MLM')
      setLocation('')
      setSummary('')
      setPosterUrl(undefined)
      setHighlight(false)
    }
  }, [isCreateEventOpen, editingAnnouncement])

  const handlePosterFile = async (file: File | undefined) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPosterError('Sila pilih fail gambar (JPG, PNG atau WEBP).')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setPosterError('Saiz fail poster melebihi had 10MB.')
      return
    }
    setPosterError(null)
    setIsProcessingPoster(true)
    try {
      const dataUrl = await processPosterImageFile(file)
      setPosterUrl(dataUrl)
    } catch (err) {
      setPosterError(err instanceof Error ? err.message : 'Gagal memproses poster.')
    } finally {
      setIsProcessingPoster(false)
      if (posterInputRef.current) posterInputRef.current.value = ''
    }
  }

  const handlePosterInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    void handlePosterFile(e.target.files?.[0])
  }

  const handlePosterDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDraggingPoster(false)
    void handlePosterFile(e.dataTransfer.files?.[0])
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !dateInput.trim() || !location.trim()) return

    const parsedIso = parseTypedEventDate(dateInput) ?? dateInput.trim()
    const dateLabel = formatMalayDateLabel(dateInput, timeLabel)
    const payload = {
      type,
      title,
      eventDate: parsedIso,
      timeLabel,
      dateLabel,
      location,
      summary: summary.trim() || 'Maklumat lanjut akan dimaklumkan oleh jurulatih gelanggang.',
      posterUrl,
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
            <input
              id="ev-date"
              type="text"
              required
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              placeholder="cth: 19 Disember 2026 atau 19/12/2026"
              className={inputClass}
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
            placeholder="cth: Latihan Gabungan & Persembahan Silat Komuniti"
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

        {/* Poster Acara Uploader */}
        <div>
          <span className="block text-xs font-bold text-slate-700 dark:text-red-100">
            Poster Acara (Pilihan)
          </span>
          <input
            ref={posterInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handlePosterInputChange}
            className="hidden"
          />

          {posterUrl ? (
            <div className="mt-1.5 overflow-hidden rounded-2xl border border-red-200/80 bg-[#F8F9FA] dark:border-[#52485B] dark:bg-[#1C1820]">
              <div className="relative bg-slate-100/80 dark:bg-[#16131A]">
                <img
                  src={posterUrl}
                  alt="Pratonton poster acara"
                  className="mx-auto max-h-52 w-full object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-red-100/80 px-3 py-2 dark:border-[#3E3743]">
                <span className="text-[11px] font-medium text-slate-500 dark:text-red-200/70">
                  Poster siap dimuat naik
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => posterInputRef.current?.click()}
                    disabled={isProcessingPoster}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200/80 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-[#DC2626] hover:text-[#DC2626] dark:border-[#4A4250] dark:bg-[#28242B] dark:text-red-100 dark:hover:border-red-400"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Tukar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPosterUrl(undefined)
                      setPosterError(null)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200/80 bg-red-50/70 px-2.5 py-1 text-xs font-semibold text-[#B91C1C] transition hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-200 dark:hover:bg-red-500/25"
                  >
                    <Trash2 className="h-3 w-3" />
                    Buang
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              role="button"
              tabIndex={0}
              onClick={() => posterInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  posterInputRef.current?.click()
                }
              }}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDraggingPoster(true)
              }}
              onDragLeave={() => setIsDraggingPoster(false)}
              onDrop={handlePosterDrop}
              className={`mt-1.5 flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed px-4 py-5 text-center transition ${
                isDraggingPoster
                  ? 'border-[#DC2626] bg-red-50/80 dark:border-red-400 dark:bg-red-500/15'
                  : 'border-red-200/80 bg-[#F8F9FA] hover:border-[#DC2626] hover:bg-red-50/40 dark:border-[#52485B] dark:bg-[#1C1820] dark:hover:border-red-400/70 dark:hover:bg-[#241F29]'
              }`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100/80 text-[#B91C1C] dark:bg-red-500/20 dark:text-red-200">
                <ImagePlus className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-red-50">
                {isProcessingPoster ? 'Memproses poster...' : 'Muat Naik Poster Acara'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-red-200/60">
                Klik atau seret gambar ke sini · JPG, PNG atau WEBP (maks 10MB)
              </span>
            </div>
          )}

          {posterError && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-300">
              {posterError}
            </p>
          )}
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
