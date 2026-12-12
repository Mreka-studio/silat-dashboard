import { useState, type FormEvent } from 'react'
import { UserPlus } from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BENGKUNG_ORDER } from '@/models/bengkungModel'
import { GELANGGANG_LIST, type GelanggangId } from '@/models/gelanggangModel'
import type { BengkungLevel, MemberCategory } from '@/models/types'
import { NativeModal } from '@/views/components/NativeModal'
import { ProfilePhotoUploader } from '@/views/components/ProfilePhotoUploader'
import { ActionButton, StyledDatePicker, StyledSelect } from '@/views/components/UiControls'

export function RegisterPesilatModal({ controller }: { controller: DashboardController }) {
  const { meta, isRegisterOpen, setIsRegisterOpen, handleRegisterPesilat } = controller

  const [fullName, setFullName] = useState('')
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined)
  const [icNumber, setIcNumber] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('2014-01-01')
  const [gelanggang, setGelanggang] = useState<GelanggangId>('gempur_khas')
  const [guardianName, setGuardianName] = useState('')
  const [phone, setPhone] = useState('601')
  const [secondaryPhone, setSecondaryPhone] = useState('')
  const [homeAddress, setHomeAddress] = useState('')
  const [medicalConditions, setMedicalConditions] = useState('')
  const [category, setCategory] = useState<MemberCategory>('Pesilat')
  const [bengkung, setBengkung] = useState<BengkungLevel>('Putih')
  const [monthlyFeeRM, setMonthlyFeeRM] = useState<number>(meta.defaultMonthlyFeeRM)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !phone.trim()) return

    handleRegisterPesilat({
      fullName,
      avatarUrl,
      icNumber,
      dateOfBirth,
      homeAddress,
      medicalConditions,
      gelanggang,
      guardianName: category === 'Pesilat' ? guardianName : undefined,
      phone,
      secondaryPhone,
      category,
      bengkung,
      monthlyFeeRM,
    })

    setFullName('')
    setAvatarUrl(undefined)
    setIcNumber('')
    setDateOfBirth('2014-01-01')
    setGelanggang('gempur_khas')
    setGuardianName('')
    setPhone('601')
    setSecondaryPhone('')
    setHomeAddress('')
    setMedicalConditions('')
    setCategory('Pesilat')
    setBengkung('Putih')
    setMonthlyFeeRM(meta.defaultMonthlyFeeRM)
  }

  const inputClass =
    'mt-1.5 h-10 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]'

  return (
    <NativeModal
      open={isRegisterOpen}
      onClose={() => setIsRegisterOpen(false)}
      title="Daftar Pesilat Baharu"
      subtitle="Kad Ahli Digital & kod QR akan dijana secara automatik selepas pendaftaran."
      maxWidthClass="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Profile Photo Upload */}
        <ProfilePhotoUploader
          fullName={fullName}
          category={category}
          avatarUrl={avatarUrl}
          onChange={setAvatarUrl}
        />

        {/* Gelanggang Selection */}
        <div>
          <label
            htmlFor="reg-gelanggang"
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
          >
            Gelanggang *
          </label>
          <StyledSelect<GelanggangId>
            id="reg-gelanggang"
            value={gelanggang}
            onChange={setGelanggang}
            className="mt-1.5"
            options={GELANGGANG_LIST.map((g) => ({
              value: g.id,
              label: g.fullLabel,
            }))}
          />
        </div>

        {/* Name & IC */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-fullname"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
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

          <div>
            <label
              htmlFor="reg-ic"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              No. I/C Pesilat *
            </label>
            <input
              id="reg-ic"
              type="text"
              required
              value={icNumber}
              onChange={(e) => setIcNumber(e.target.value)}
              placeholder="cth: 140518-10-0823"
              className={inputClass}
            />
          </div>
        </div>

        {/* DOB, Category, Bengkung */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="reg-dob"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              Tarikh Lahir *
            </label>
            <StyledDatePicker
              id="reg-dob"
              value={dateOfBirth}
              onChange={setDateOfBirth}
              className="mt-1.5"
            />
          </div>

          <div>
            <label
              htmlFor="reg-category"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              Kategori Ahli
            </label>
            <StyledSelect<MemberCategory>
              id="reg-category"
              value={category}
              onChange={setCategory}
              className="mt-1.5"
              options={[
                { value: 'Pesilat', label: 'Pesilat' },
                { value: 'Jurulatih', label: 'Jurulatih' },
              ]}
            />
          </div>

          <div>
            <label
              htmlFor="reg-bengkung"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              Bengkung Permulaan
            </label>
            <StyledSelect<BengkungLevel>
              id="reg-bengkung"
              value={bengkung}
              onChange={setBengkung}
              className="mt-1.5"
              options={BENGKUNG_ORDER.map((level) => ({
                value: level,
                label: `Bengkung ${level}`,
              }))}
            />
          </div>
        </div>

        {/* Guardian & Monthly Fee */}
        {category === 'Pesilat' && (
          <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
            <div>
              <label
                htmlFor="reg-guardian"
                className="block text-xs font-bold text-slate-700 dark:text-red-100"
              >
                Nama Ibu Bapa / Waris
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

            <div>
              <label
                htmlFor="reg-fee"
                className="block text-xs font-bold text-slate-700 dark:text-red-100"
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
          </div>
        )}

        {/* Primary & Secondary Phone */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-phone"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              No. Telefon Utama / WhatsApp *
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

          <div>
            <label
              htmlFor="reg-phone2"
              className="block text-xs font-bold text-slate-700 dark:text-red-100"
            >
              No. Telefon Kedua (Kecemasan / Waris)
            </label>
            <input
              id="reg-phone2"
              type="tel"
              value={secondaryPhone}
              onChange={(e) => setSecondaryPhone(e.target.value)}
              placeholder="60198765432"
              className={inputClass}
            />
          </div>
        </div>

        {/* Home Address */}
        <div>
          <label
            htmlFor="reg-address"
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
          >
            Alamat Rumah
          </label>
          <textarea
            id="reg-address"
            rows={2}
            value={homeAddress}
            onChange={(e) => setHomeAddress(e.target.value)}
            placeholder="No. rumah, jalan, taman, poskod & bandar..."
            className="mt-1.5 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
          />
        </div>

        {/* Medical Conditions */}
        <div>
          <label
            htmlFor="reg-medical"
            className="block text-xs font-bold text-slate-700 dark:text-red-100"
          >
            Penyakit / Alahan (Maklumat Kesihatan)
          </label>
          <input
            id="reg-medical"
            type="text"
            value={medicalConditions}
            onChange={(e) => setMedicalConditions(e.target.value)}
            placeholder="cth: Tiada / Asma ringan (bawa inhaler) / Alahan..."
            className={inputClass}
          />
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-red-100/80 pt-4 dark:border-[#2F252A]">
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
