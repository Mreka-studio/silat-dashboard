import { useRef, useState, type ChangeEvent } from 'react'
import { Camera, Trash2 } from 'lucide-react'
import { processProfileImageFile } from '@/models/imageUtils'
import type { MemberCategory } from '@/models/types'
import { MemberAvatar } from '@/views/components/MemberAvatar'

interface ProfilePhotoUploaderProps {
  fullName: string
  category?: MemberCategory
  avatarUrl?: string
  onChange: (nextUrl: string | undefined) => void
}

export function ProfilePhotoUploader({
  fullName,
  category = 'Pesilat',
  avatarUrl,
  onChange,
}: ProfilePhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Sila pilih fail gambar (JPG, PNG atau WebP).')
      return
    }

    setBusy(true)
    setError(null)
    try {
      const compressed = await processProfileImageFile(file, 240)
      onChange(compressed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat naik gambar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-red-100 bg-[#FAFAFA] p-3.5 dark:border-[#52485B] dark:bg-[#1C1820]">
      <MemberAvatar
        fullName={fullName || 'Pesilat'}
        avatarUrl={avatarUrl}
        category={category}
        size="lg"
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-slate-800 dark:text-white">
          Gambar Profil Ahli (Pilihan)
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-300">
          Dipaparkan pada Kad Ahli Digital, senarai pesilat &amp; carta ranking.
        </p>
        {error && <p className="mt-1 text-[11px] font-semibold text-red-600 dark:text-red-400">{error}</p>}
      </div>

      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-red-200/80 bg-red-50 px-3 text-xs font-semibold text-red-800 transition hover:bg-red-100 disabled:opacity-50 dark:border-red-400/35 dark:bg-red-500/20 dark:text-red-100 dark:hover:bg-red-500/30"
        >
          <Camera className="h-3.5 w-3.5" />
          {busy ? 'Memproses...' : avatarUrl ? 'Tukar Gambar' : 'Muat Naik'}
        </button>

        {avatarUrl && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            aria-label="Buang gambar profil"
            title="Buang gambar"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-[#52485B] dark:bg-[#28242B] dark:text-slate-300 dark:hover:bg-red-500/20 dark:hover:text-red-200"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}
