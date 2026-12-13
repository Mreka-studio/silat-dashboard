import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  Award,
  Calendar,
  Check,
  CreditCard,
  HeartPulse,
  MapPin,
  Save,
  Trash2,
  UserCog,
} from 'lucide-react'
import type { DashboardController } from '@/controllers/useDashboardController'
import { BENGKUNG_ORDER, computeGradingReadiness } from '@/models/bengkungModel'
import {
  formatMemberGelanggangHeader,
  GELANGGANG_LIST,
  getMemberGelanggangIds,
  type GelanggangId,
} from '@/models/gelanggangModel'
import type { BengkungLevel, FeeStatus, MemberCategory } from '@/models/types'
import { BengkungBadge, FeeStatusBadge } from '@/views/components/BengkungBadge'
import { MemberAvatar } from '@/views/components/MemberAvatar'
import { ProfilePhotoUploader } from '@/views/components/ProfilePhotoUploader'
import { QrCodeSvg } from '@/views/components/QrCodeSvg'
import { ActionButton, StyledDatePicker, StyledSelect } from '@/views/components/UiControls'

export function EditPesilatPageView({ controller }: { controller: DashboardController }) {
  const {
    editingPesilat,
    handleOpenAdminHome,
    handleUpdatePesilat,
    handleDeletePesilat,
    setActiveDigitalIdMember,
  } = controller

  const [fullName, setFullName] = useState('')
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined)
  const [icNumber, setIcNumber] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('2014-01-01')
  const [joinedDate, setJoinedDate] = useState('')
  const [gelanggang, setGelanggang] = useState<GelanggangId>('gempur_khas')
  const [gelanggangList, setGelanggangList] = useState<GelanggangId[]>(['gempur_khas'])
  const [guardianName, setGuardianName] = useState('')
  const [phone, setPhone] = useState('')
  const [secondaryPhone, setSecondaryPhone] = useState('')
  const [homeAddress, setHomeAddress] = useState('')
  const [medicalConditions, setMedicalConditions] = useState('')
  const [category, setCategory] = useState<MemberCategory>('Pesilat')
  const [bengkung, setBengkung] = useState<BengkungLevel>('Putih')
  const [status, setStatus] = useState<'Aktif' | 'Cuti'>('Aktif')
  const [monthlyFeeRM, setMonthlyFeeRM] = useState<number>(60)
  const [feeStatus, setFeeStatus] = useState<FeeStatus>('Lunas')
  const [sessionsCompletedInGrade, setSessionsCompletedInGrade] = useState<number>(0)
  const [totalSessions, setTotalSessions] = useState<number>(0)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (!editingPesilat) return
    setFullName(editingPesilat.fullName)
    setAvatarUrl(editingPesilat.avatarUrl)
    setIcNumber(editingPesilat.icNumber ?? '')
    setDateOfBirth(editingPesilat.dateOfBirth ?? '2014-01-01')
    setJoinedDate(editingPesilat.joinedDate ?? new Date().toISOString().slice(0, 10))
    const initialGelanggangIds = getMemberGelanggangIds(editingPesilat)
    setGelanggang(initialGelanggangIds[0])
    setGelanggangList(initialGelanggangIds)
    setGuardianName(editingPesilat.guardianName ?? '')
    setPhone(editingPesilat.phone)
    setSecondaryPhone(editingPesilat.secondaryPhone ?? '')
    setHomeAddress(editingPesilat.homeAddress ?? '')
    setMedicalConditions(editingPesilat.medicalConditions ?? 'Tiada')
    setCategory(editingPesilat.category)
    setBengkung(editingPesilat.bengkung)
    setStatus(editingPesilat.status)
    setMonthlyFeeRM(editingPesilat.monthlyFeeRM)
    setFeeStatus(editingPesilat.feeStatus)
    setSessionsCompletedInGrade(editingPesilat.sessionsCompletedInGrade)
    setTotalSessions(editingPesilat.totalSessions)
    setConfirmDelete(false)
  }, [editingPesilat])

  if (!editingPesilat) {
    return (
      <div className="rounded-3xl border border-red-200/60 bg-white p-8 text-center dark:border-[#423A48] dark:bg-[#28242B]">
        <p className="text-sm font-semibold text-slate-600 dark:text-red-100/75">
          Rekod pesilat tidak ditemui.
        </p>
        <div className="mt-4">
          <ActionButton
            variant="primary"
            size="md"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={handleOpenAdminHome}
          >
            Kembali ke Papan Pemuka
          </ActionButton>
        </div>
      </div>
    )
  }

  const handleToggleJurulatihGelanggang = (id: GelanggangId) => {
    setGelanggangList((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev
        const next = prev.filter((item) => item !== id)
        setGelanggang(next[0])
        return next
      }
      const next = [...prev, id]
      setGelanggang(next[0])
      return next
    })
  }

  const activeGelanggangList =
    category === 'Jurulatih'
      ? gelanggangList.length > 0
        ? gelanggangList
        : [gelanggang]
      : undefined

  const previewMember = {
    ...editingPesilat,
    fullName: fullName || editingPesilat.fullName,
    icNumber,
    dateOfBirth,
    gelanggang: activeGelanggangList ? activeGelanggangList[0] : gelanggang,
    gelanggangList: activeGelanggangList,
    medicalConditions,
    category,
    bengkung,
    status,
    feeStatus: category === 'Jurulatih' ? 'Lunas' : feeStatus,
    sessionsCompletedInGrade,
    totalSessions,
  }
  const readiness = computeGradingReadiness(previewMember)
  const gelanggangHeader = formatMemberGelanggangHeader(previewMember)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !phone.trim()) return

    handleUpdatePesilat(editingPesilat.id, {
      fullName,
      avatarUrl: avatarUrl ?? '',
      icNumber,
      dateOfBirth,
      homeAddress,
      medicalConditions,
      gelanggang: activeGelanggangList ? activeGelanggangList[0] : gelanggang,
      gelanggangList: activeGelanggangList,
      guardianName,
      phone,
      secondaryPhone,
      category,
      bengkung,
      joinedDate,
      status,
      monthlyFeeRM,
      feeStatus,
      sessionsCompletedInGrade,
      totalSessions,
    })
  }

  const inputClass =
    'mt-1.5 h-10 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]'

  return (
    <div className="space-y-6">
      {/* Page Header & Prominent Back Navigation */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ActionButton
            variant="soft"
            size="lg"
            className="w-full sm:w-auto"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={handleOpenAdminHome}
          >
            Kembali ke Papan Pemuka
          </ActionButton>

          <ActionButton
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            icon={<CreditCard className="h-4 w-4" />}
            onClick={() => setActiveDigitalIdMember(editingPesilat)}
          >
            Lihat Kad Digital
          </ActionButton>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              Sunting Maklumat Pesilat
            </h1>
            <span className="rounded-full border border-red-200/80 bg-red-50 px-2.5 py-0.5 font-mono text-xs font-bold text-red-800 dark:border-red-400/30 dark:bg-red-500/20 dark:text-red-200">
              {editingPesilat.memberCode}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-red-100/70">
            Kemas kini profil, gelanggang, no. I/C, alamat rumah, kesihatan, dan tahap bengkung.
          </p>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Left: Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-red-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] sm:p-6 dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
        >
          {/* Section 1: Basic Info & Gelanggang */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-red-100/80 pb-3 dark:border-[#3E3743]">
              <UserCog className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-red-100">
                Maklumat Asas &amp; Gelanggang
              </h2>
            </div>

            <ProfilePhotoUploader
              fullName={fullName}
              category={category}
              avatarUrl={avatarUrl}
              onChange={setAvatarUrl}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="edit-gelanggang"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  {category === 'Jurulatih'
                    ? 'Gelanggang Mengajar * (Boleh pilih 1 atau kedua-dua gelanggang)'
                    : 'Gelanggang *'}
                </label>
                {category === 'Jurulatih' ? (
                  <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                    {GELANGGANG_LIST.map((g) => {
                      const selected = gelanggangList.includes(g.id)
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => handleToggleJurulatihGelanggang(g.id)}
                          aria-pressed={selected}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                            selected
                              ? 'border-[#DC2626] bg-red-50/75 dark:border-red-400 dark:bg-red-500/15'
                              : 'border-red-200/70 bg-[#F8F9FA] hover:border-red-300 dark:border-[#52485B] dark:bg-[#1C1820] dark:hover:border-red-400/50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition ${
                              selected
                                ? 'border-[#DC2626] bg-[#DC2626] text-white'
                                : 'border-slate-300 bg-white dark:border-[#52485B] dark:bg-[#28242B]'
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white">
                              {g.name}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-red-200/70">
                              <MapPin className="h-3 w-3 shrink-0 text-[#DC2626] dark:text-red-300" />
                              <span>{g.location}</span>
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <StyledSelect<GelanggangId>
                    id="edit-gelanggang"
                    value={gelanggang}
                    onChange={(val) => {
                      setGelanggang(val)
                      setGelanggangList([val])
                    }}
                    className="mt-1.5"
                    options={GELANGGANG_LIST.map((g) => ({
                      value: g.id,
                      label: g.fullLabel,
                    }))}
                  />
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-fullname"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Nama Penuh *
                </label>
                <input
                  id="edit-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-ic"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  No. I/C Pesilat
                </label>
                <input
                  id="edit-ic"
                  type="text"
                  value={icNumber}
                  onChange={(e) => setIcNumber(e.target.value)}
                  placeholder="cth: 130418-10-0823"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-dob"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Tarikh Lahir
                </label>
                <StyledDatePicker
                  id="edit-dob"
                  value={dateOfBirth}
                  onChange={setDateOfBirth}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-joined-date"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Tarikh Sertai
                </label>
                <StyledDatePicker
                  id="edit-joined-date"
                  value={joinedDate}
                  onChange={setJoinedDate}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-category"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Kategori Ahli
                </label>
                <StyledSelect<MemberCategory>
                  id="edit-category"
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
                  htmlFor="edit-status"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Status Keahlian
                </label>
                <StyledSelect<'Aktif' | 'Cuti'>
                  id="edit-status"
                  value={status}
                  onChange={setStatus}
                  className="mt-1.5"
                  options={[
                    { value: 'Aktif', label: 'Aktif' },
                    { value: 'Cuti', label: 'Cuti' },
                  ]}
                />
              </div>

              {category === 'Pesilat' && (
                <div>
                  <label
                    htmlFor="edit-guardian"
                    className="block text-xs font-bold text-slate-700 dark:text-red-100"
                  >
                    Nama Ibu Bapa / Waris
                  </label>
                  <input
                    id="edit-guardian"
                    type="text"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder="cth: Encik Hakim bin Salleh"
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="edit-phone"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  No. Telefon Utama / WhatsApp *
                </label>
                <input
                  id="edit-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-phone2"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  No. Telefon Kedua (Kecemasan / Waris)
                </label>
                <input
                  id="edit-phone2"
                  type="tel"
                  value={secondaryPhone}
                  onChange={(e) => setSecondaryPhone(e.target.value)}
                  placeholder="60198765432"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="edit-address"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Alamat Rumah
                </label>
                <textarea
                  id="edit-address"
                  rows={2}
                  value={homeAddress}
                  onChange={(e) => setHomeAddress(e.target.value)}
                  placeholder="Alamat lengkap kediaman..."
                  className="mt-1.5 w-full rounded-xl border border-red-200/70 bg-[#F8F9FA] p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none dark:border-[#52485B] dark:bg-[#1C1820] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-red-400 dark:focus:bg-[#18141B]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="edit-medical"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Penyakit / Alahan (Maklumat Kesihatan)
                </label>
                <input
                  id="edit-medical"
                  type="text"
                  value={medicalConditions}
                  onChange={(e) => setMedicalConditions(e.target.value)}
                  placeholder="cth: Tiada / Asma ringan (bawa inhaler)"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Bengkung & Training Sessions */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-red-100/80 pb-3 dark:border-[#3E3743]">
              <Award className="h-4 w-4 text-[#DC2626] dark:text-red-300" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-red-100">
                Tahap Bengkung &amp; Latihan
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="edit-bengkung"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Tahap Bengkung
                </label>
                <StyledSelect<BengkungLevel>
                  id="edit-bengkung"
                  value={bengkung}
                  onChange={setBengkung}
                  className="mt-1.5"
                  options={BENGKUNG_ORDER.map((level) => ({
                    value: level,
                    label: `Bengkung ${level}`,
                  }))}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-sessions-grade"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Sesi Dalam Bengkung Semasa
                </label>
                <input
                  id="edit-sessions-grade"
                  type="number"
                  min={0}
                  value={sessionsCompletedInGrade}
                  onChange={(e) => setSessionsCompletedInGrade(Number(e.target.value))}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-sessions-total"
                  className="block text-xs font-bold text-slate-700 dark:text-red-100"
                >
                  Jumlah Sesi Keseluruhan
                </label>
                <input
                  id="edit-sessions-total"
                  type="number"
                  min={0}
                  value={totalSessions}
                  onChange={(e) => setTotalSessions(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Section 3: Fee Settings (Pesilat only) */}
          {category === 'Pesilat' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-red-100/80 pb-3 dark:border-[#3E3743]">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-red-100">
                  Tetapan Yuran ({editingPesilat.feeMonthLabel})
                </h2>
              </div>

              <ProfilePhotoUploader
              fullName={fullName}
              category={category}
              avatarUrl={avatarUrl}
              onChange={setAvatarUrl}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-fee-rm"
                    className="block text-xs font-bold text-slate-700 dark:text-red-100"
                  >
                    Yuran Bulanan (RM)
                  </label>
                  <input
                    id="edit-fee-rm"
                    type="number"
                    min={0}
                    step={5}
                    value={monthlyFeeRM}
                    onChange={(e) => setMonthlyFeeRM(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-fee-status"
                    className="block text-xs font-bold text-slate-700 dark:text-red-100"
                  >
                    Status Yuran Semasa
                  </label>
                  <StyledSelect<FeeStatus>
                    id="edit-fee-status"
                    value={feeStatus}
                    onChange={setFeeStatus}
                    className="mt-1.5"
                    options={[
                      { value: 'Lunas', label: 'Lunas' },
                      { value: 'Tertunggak', label: 'Tertunggak' },
                    ]}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Footer Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-red-100/80 pt-5 dark:border-[#3E3743]">
            <div>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-500/15"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Padam Pesilat
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDeletePesilat(editingPesilat.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Sahkan Padam
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="cursor-pointer rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-red-200/70"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <ActionButton variant="outline" size="md" onClick={handleOpenAdminHome}>
                Batal
              </ActionButton>
              <ActionButton
                type="submit"
                variant="primary"
                size="md"
                icon={<Save className="h-4 w-4" />}
              >
                Simpan Perubahan
              </ActionButton>
            </div>
          </div>
        </form>

        {/* Right: Live Profile & Grading Readiness Preview */}
        <aside className="space-y-4">
          <div className="rounded-3xl border border-red-200/60 bg-white p-5 shadow-[0_1px_3px_rgba(24,15,19,0.04)] dark:border-[#423A48] dark:bg-[#28242B] dark:shadow-[0_4px_20px_rgba(0,0,0,0.22)]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C] dark:text-red-300">
              Pratonton Profil
            </p>
            <div className="mt-3 flex items-center gap-3">
              <MemberAvatar
                fullName={previewMember.fullName}
                avatarUrl={avatarUrl}
                category={category}
                size="lg"
              />
              <div className="min-w-0">
                <h3 className="truncate text-base font-extrabold text-slate-900 dark:text-white">
                  {previewMember.fullName}
                </h3>
                <p className="font-mono text-xs text-slate-500 dark:text-red-100/65">
                  {editingPesilat.memberCode}
                  {icNumber ? ` · I/C: ${icNumber}` : ''}
                </p>
              </div>
            </div>

            {/* Gelanggang & Health Summary */}
            <div className="mt-3 space-y-1.5 rounded-2xl border border-red-100 bg-[#FAFAFA] p-3 text-xs dark:border-[#4A4250] dark:bg-[#332E37]">
              <div className="flex items-start gap-2 text-slate-700 dark:text-red-100">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626] dark:text-red-300" />
                <div>
                  <p className="font-bold">{gelanggangHeader.title}</p>
                  <p className="text-[11px] text-slate-500 dark:text-red-100/65">
                    {gelanggangHeader.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 border-t border-red-100/70 pt-1.5 text-slate-700 dark:border-[#423A48] dark:text-red-100">
                <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626] dark:text-red-300" />
                <span>
                  Tarikh Sertai: <strong>{joinedDate || editingPesilat.joinedDate}</strong>
                </span>
              </div>
              <div className="flex items-start gap-2 border-t border-red-100/70 pt-1.5 text-slate-700 dark:border-[#423A48] dark:text-red-100">
                <HeartPulse className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626] dark:text-red-300" />
                <span>
                  Kesihatan: <strong>{medicalConditions || 'Tiada'}</strong>
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <BengkungBadge level={bengkung} />
              {category === 'Pesilat' && <FeeStatusBadge status={feeStatus} />}
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-[#4A4250] dark:bg-[#332E37] dark:text-red-100">
                {status}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-red-100 bg-red-50/50 p-3.5 dark:border-[#4A4250] dark:bg-[#332E37]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-red-100">
                <span>Kelayakan Ujian</span>
                <span>{readiness.sessionProgressPct}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-red-100 dark:bg-[#241F27]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#F87171] transition-all"
                  style={{ width: `${readiness.sessionProgressPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-medium text-slate-600 dark:text-red-100/75">
                {readiness.statusLabel}
              </p>
            </div>

            <div className="mt-4 flex flex-col items-center rounded-2xl border border-red-100 bg-[#FAFAFA] p-4 dark:border-[#4A4250] dark:bg-[#332E37]">
              <div className="rounded-xl bg-white p-2 shadow-xs">
                <QrCodeSvg value={editingPesilat.memberCode} size={112} />
              </div>
              <p className="mt-2 text-[11px] font-medium text-slate-500 dark:text-red-100/65">
                Kod QR Pengesahan Gelanggang
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
