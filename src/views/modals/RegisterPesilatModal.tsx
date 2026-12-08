import { useState, type FormEvent } from 'react'
import { UserPlus } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BENGKUNG_ORDER } from '@/models/bengkungModel'
import type { BengkungLevel, MemberCategory } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ActionButton } from '@/views/components/UiControls'

export function RegisterPesilatModal({ controller }: { controller: DashboardController }) {
  const { meta, isRegisterOpen, setIsRegisterOpen, handleRegisterPesilat } = controller

  const [fullName, setFullName] = useState('')
  const [guardianName, setGuardianName] = useState('')
  const [phone, setPhone] = useState('601')
  const [category, setCategory] = useState<MemberCategory>('Pesilat')
  const [bengkung, setBengkung] = useState<BengkungLevel>('Putih')
  const [monthlyFeeRM, setMonthlyFeeRM] = useState<number>(meta.defaultMonthlyFeeRM)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !phone.trim()) return

    handleRegisterPesilat({
      fullName,
      guardianName: category === 'Pesilat' ? guardianName : undefined,
      phone,
      category,
      bengkung,
      monthlyFeeRM,
    })

    setFullName('')
    setGuardianName('')
    setPhone('601')
    setCategory('Pesilat')
    setBengkung('Putih')
    setMonthlyFeeRM(meta.defaultMonthlyFeeRM)
  }

  const inputClass =
    'mt-1.5 h-10 w-full rounded-xl border border-rose-200/70 bg-[#F8F9FA] px-3.5 text-sm text-slate-900 focus:border-[#D95D6D] focus:bg-white focus:outline-none dark:border-[#3A2E33] dark:bg-[#261F23] dark:text-rose-50 dark:placeholder:text-rose-200/45'

  return (
    <NativeModal
      open={isRegisterOpen}
      onClose={() => setIsRegisterOpen(false)}
      title="Daftar Pesilat Baharu"
      subtitle="Kad Ahli Digital & kod QR akan dijana secara automatik selepas pendaftaran."
      maxWidthClass="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="reg-fullname"
            className="block text-xs font-bold text-slate-700 dark:text-rose-100"
          >
            Nama Penuh *
          </label>
          <input
            id="reg-fullname"
            type="text"
            required
            autoFocus
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="cth: Muhammad Amirul Hakim"
            className={inputClass}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-category"
              className="block text-xs font-bold text-slate-700 dark:text-rose-100"
            >
              Kategori Ahli
            </label>
            <select
              id="reg-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as MemberCategory)}
              className={inputClass}
            >
              <option value="Pesilat">Pesilat</option>
              <option value="Jurulatih">Jurulatih</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-bengkung"
              className="block text-xs font-bold text-slate-700 dark:text-rose-100"
            >
              Tahap Bengkung Permulaan
            </label>
            <select
              id="reg-bengkung"
              value={bengkung}
              onChange={(e) => setBengkung(e.target.value as BengkungLevel)}
              className={inputClass}
            >
              {BENGKUNG_ORDER.map((level) => (
                <option key={level} value={level}>
                  Bengkung {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        {category === 'Pesilat' && (
          <div>
            <label
              htmlFor="reg-guardian"
              className="block text-xs font-bold text-slate-700 dark:text-rose-100"
            >
              Nama Ibu Bapa / Waris (Pilihan)
            </label>
            <input
              id="reg-guardian"
              type="text"
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              placeholder="cth: Encik Azhar bin Ismail"
              className={inputClass}
            />
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-phone"
              className="block text-xs font-bold text-slate-700 dark:text-rose-100"
            >
              No. WhatsApp (Format 601...) *
            </label>
            <input
              id="reg-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="60123456789"
              className={inputClass}
            />
          </div>

          {category === 'Pesilat' && (
            <div>
              <label
                htmlFor="reg-fee"
                className="block text-xs font-bold text-slate-700 dark:text-rose-100"
              >
                Yuran Bulanan (RM)
              </label>
              <input
                id="reg-fee"
                type="number"
                min={0}
                step={5}
                value={monthlyFeeRM}
                onChange={(e) => setMonthlyFeeRM(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-rose-100/80 pt-4 dark:border-[#2F252A]">
          <ActionButton
            type="button"
            variant="outline"
            size="md"
            onClick={() => setIsRegisterOpen(false)}
          >
            Batal
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            size="md"
            icon={<UserPlus className="h-4 w-4" />}
          >
            Simpan &amp; Jana Kad Digital
          </ActionButton>
        </div>
      </form>
    </NativeModal>
  )
}
