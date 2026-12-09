import { Calendar, CalendarPlus, MapPin, Megaphone, Pencil, Plus, Trash2 } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { ActionButton } from '@/views/components/UiControls'

const TYPE_STYLES: Record<string, string> = {
  'Ujian Bengkung':
    'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/25',
  Kejohanan:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-200 dark:border-amber-400/25',
  Majlis:
    'bg-pink-50 text-pink-800 border-pink-200 dark:bg-pink-500/15 dark:text-pink-200 dark:border-pink-400/25',
  'Notis Gelanggang':
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
}

export function AnnouncementsSection({ controller }: { controller: DashboardController }) {
  const {
    announcements,
    handleOpenCreateAnnouncement,
    handleOpenEditAnnouncement,
    handleDeleteAnnouncement,
  } = controller

  return (
    <section
      aria-labelledby="announcements-heading"
      className="rounded-3xl border border-rose-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-100/80 pb-4 dark:border-[#3E3743]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-[#D95D6D] dark:bg-rose-500/15 dark:text-rose-300">
            <Megaphone className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="announcements-heading"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-rose-50"
            >
              Jadual Mercu Tanda &amp; Pengumuman
            </h2>
            <p className="text-xs text-slate-500 dark:text-rose-200/65">
              Ujian kenaikan bengkung, kejohanan dan majlis rasmi gelanggang.
            </p>
          </div>
        </div>

        <ActionButton
          variant="primary"
          size="sm"
          icon={<CalendarPlus className="h-3.5 w-3.5" />}
          onClick={handleOpenCreateAnnouncement}
        >
          Acara Baharu
        </ActionButton>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {announcements.map((item) => (
          <article
            key={item.id}
            className={`group flex flex-col justify-between rounded-2xl border p-4 transition ${
              item.highlight
                ? 'border-rose-200 bg-rose-50/50 dark:border-[#6B3E4B] dark:bg-[#35242B]'
                : 'border-rose-100/90 bg-[#FFFBFB] dark:border-[#4A4250] dark:bg-[#332E37]'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                    TYPE_STYLES[item.type] ?? TYPE_STYLES['Notis Gelanggang']
                  }`}
                >
                  {item.type}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleOpenEditAnnouncement(item)}
                    aria-label={`Sunting acara ${item.title}`}
                    title="Sunting acara"
                    className="cursor-pointer rounded-lg border border-rose-200/70 bg-white/80 p-1.5 text-rose-700 transition hover:border-[#D95D6D] hover:bg-rose-50 hover:text-rose-900 dark:border-[#4A4250] dark:bg-[#28242B] dark:text-rose-200 dark:hover:border-rose-400/60 dark:hover:bg-[#3A3340]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteAnnouncement(item.id)}
                    aria-label={`Padam acara ${item.title}`}
                    title="Padam acara"
                    className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-100/80 hover:text-rose-700 dark:text-rose-200/50 dark:hover:bg-rose-500/20 dark:hover:text-rose-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-rose-50">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-rose-200/70">
                {item.summary}
              </p>
            </div>

            <div className="mt-4 space-y-1 border-t border-rose-200/50 pt-3 text-xs font-medium text-slate-600 dark:border-[#4A4250] dark:text-rose-200/75">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#D95D6D] dark:text-rose-300" />
                <span>{item.dateLabel}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D95D6D] dark:text-rose-300" />
                <span>{item.location}</span>
              </div>
            </div>
          </article>
        ))}

        {/* Quick Create New Event Card */}
        <button
          type="button"
          onClick={handleOpenCreateAnnouncement}
          className="flex min-h-[168px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-rose-200/90 bg-rose-50/30 p-5 text-center transition hover:border-[#D95D6D] hover:bg-rose-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D6D] dark:border-[#4A4250] dark:bg-[#2F2A33]/60 dark:hover:border-rose-400/60 dark:hover:bg-[#36303B]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-[#C94C5C] dark:bg-rose-500/20 dark:text-rose-200">
            <Plus className="h-5 w-5" />
          </span>
          <span className="text-sm font-bold text-slate-800 dark:text-rose-50">
            Cipta Acara Baharu
          </span>
          <span className="max-w-[200px] text-xs text-slate-500 dark:text-rose-100/65">
            Tambah ujian bengkung, kejohanan, majlis atau notis gelanggang
          </span>
        </button>
      </div>
    </section>
  )
}
