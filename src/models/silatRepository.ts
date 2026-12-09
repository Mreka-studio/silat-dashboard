import type {
  Announcement,
  GelanggangMeta,
  NewAnnouncementPayload,
  NewPesilatPayload,
  Pesilat,
  TrainingSession,
  UpdatePesilatPayload,
} from './types'

const STORAGE_KEY = 'spgs_mreka_state_v1'

export interface SilatStoreState {
  meta: GelanggangMeta
  tonightsSession: TrainingSession
  pesilatList: Pesilat[]
  announcements: Announcement[]
}

const INITIAL_STATE: SilatStoreState = {
  meta: {
    name: 'Sistem Pengurusan Gelanggang Silat',
    branchName: 'Gelanggang Gayong Seri Petaling',
    brandCredit: 'Design & Build by Mreka',
    currentMonthLabel: 'Disember 2026',
    defaultMonthlyFeeRM: 60,
  },
  tonightsSession: {
    id: 'sesi-2026-12-09',
    title: 'Sesi Malam Ini — Latihan Gelanggang',
    dateLabel: 'Rabu, 9 Disember 2026',
    timeRange: '8:30 MLM – 10:30 MLM',
    location: 'Dewan Terbuka Gelanggang Utama, Seri Petaling',
    leadJurulatih: 'Cikgu Razak bin Osman',
    focusTopic: 'Bunga Sembah, Buah Pukulan & Persediaan Ujian Bengkung',
    isLive: true,
    weatherNote: 'Cuaca cerah · Tikar gelanggang tersedia',
  },
  pesilatList: [
    {
      id: 'jur-001',
      memberCode: 'SPGS-JR-001',
      fullName: 'Cikgu Razak bin Osman',
      phone: '60123450011',
      category: 'Jurulatih',
      bengkung: 'Hitam',
      joinedDate: '2019-02-10',
      bengkungSince: '2023-05-01',
      sessionsCompletedInGrade: 64,
      totalSessions: 218,
      feeStatus: 'Lunas',
      monthlyFeeRM: 0,
      lastPaidDate: '2026-12-01',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: true,
      lastCheckInTime: '8:12 MLM',
      status: 'Aktif',
    },
    {
      id: 'pes-001',
      memberCode: 'SPGS-26-101',
      fullName: 'Muhammad Daniel Hakim',
      guardianName: 'Encik Hakim bin Salleh',
      phone: '60134561122',
      category: 'Pesilat',
      bengkung: 'Hijau',
      joinedDate: '2025-03-15',
      bengkungSince: '2026-04-12',
      sessionsCompletedInGrade: 24,
      totalSessions: 46,
      feeStatus: 'Lunas',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-12-02',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: true,
      lastCheckInTime: '8:21 MLM',
      status: 'Aktif',
    },
    {
      id: 'pes-002',
      memberCode: 'SPGS-26-102',
      fullName: 'Nur Aina Batrisyia',
      guardianName: 'Puan Faridah binti Yusof',
      phone: '60197892233',
      category: 'Pesilat',
      bengkung: 'Merah',
      joinedDate: '2024-01-20',
      bengkungSince: '2026-01-18',
      sessionsCompletedInGrade: 30,
      totalSessions: 94,
      feeStatus: 'Tertunggak',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-11-04',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: true,
      lastCheckInTime: '8:24 MLM',
      status: 'Aktif',
    },
    {
      id: 'pes-003',
      memberCode: 'SPGS-26-103',
      fullName: 'Ahmad Faizuddin Zulkifli',
      guardianName: 'Encik Zulkifli bin Ahmad',
      phone: '60172234455',
      category: 'Pesilat',
      bengkung: 'Putih',
      joinedDate: '2026-08-05',
      bengkungSince: '2026-08-05',
      sessionsCompletedInGrade: 17,
      totalSessions: 17,
      feeStatus: 'Tertunggak',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-11-08',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: false,
      status: 'Aktif',
    },
    {
      id: 'pes-004',
      memberCode: 'SPGS-26-104',
      fullName: 'Siti Nurul Huda',
      guardianName: 'Puan Rohana binti Karim',
      phone: '60129987766',
      category: 'Pesilat',
      bengkung: 'Hijau',
      joinedDate: '2025-06-11',
      bengkungSince: '2026-06-20',
      sessionsCompletedInGrade: 19,
      totalSessions: 38,
      feeStatus: 'Lunas',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-12-03',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: true,
      lastCheckInTime: '8:27 MLM',
      status: 'Aktif',
    },
    {
      id: 'pes-005',
      memberCode: 'SPGS-26-105',
      fullName: 'Irfan Syahmi bin Roslan',
      guardianName: 'Encik Roslan bin Ibrahim',
      phone: '60183345566',
      category: 'Pesilat',
      bengkung: 'Merah',
      joinedDate: '2023-09-02',
      bengkungSince: '2025-11-15',
      sessionsCompletedInGrade: 34,
      totalSessions: 112,
      feeStatus: 'Tertunggak',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-11-02',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: false,
      status: 'Aktif',
    },
    {
      id: 'pes-006',
      memberCode: 'SPGS-26-106',
      fullName: 'Amira Sofea binti Azman',
      guardianName: 'Encik Azman bin Nasir',
      phone: '60165543321',
      category: 'Pesilat',
      bengkung: 'Putih',
      joinedDate: '2026-09-14',
      bengkungSince: '2026-09-14',
      sessionsCompletedInGrade: 11,
      totalSessions: 11,
      feeStatus: 'Lunas',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-12-01',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: true,
      lastCheckInTime: '8:29 MLM',
      status: 'Aktif',
    },
    {
      id: 'pes-007',
      memberCode: 'SPGS-26-107',
      fullName: 'Muhammad Harith Iskandar',
      guardianName: 'Puan Salmah binti Daud',
      phone: '601122334455',
      category: 'Pesilat',
      bengkung: 'Hijau',
      joinedDate: '2025-01-08',
      bengkungSince: '2026-02-10',
      sessionsCompletedInGrade: 26,
      totalSessions: 55,
      feeStatus: 'Tertunggak',
      monthlyFeeRM: 60,
      lastPaidDate: '2026-10-30',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: false,
      status: 'Aktif',
    },
    {
      id: 'jur-002',
      memberCode: 'SPGS-JR-002',
      fullName: 'Cikgu Haziq bin Mazlan',
      phone: '60126678899',
      category: 'Jurulatih',
      bengkung: 'Hitam',
      joinedDate: '2021-05-19',
      bengkungSince: '2024-08-10',
      sessionsCompletedInGrade: 45,
      totalSessions: 148,
      feeStatus: 'Lunas',
      monthlyFeeRM: 0,
      lastPaidDate: '2026-12-01',
      feeMonthLabel: 'Disember 2026',
      checkedInTonight: true,
      lastCheckInTime: '8:15 MLM',
      status: 'Aktif',
    },
  ],
  announcements: [
    {
      id: 'ann-1',
      type: 'Ujian Bengkung',
      title: 'Ujian Kenaikan Bengkung Suku Ke-4',
      eventDate: '2026-12-19',
      timeLabel: '8:00 PG',
      dateLabel: 'Sabtu, 19 Disember 2026 · 8:00 PG',
      location: 'Dewan Utama Seri Petaling',
      summary: 'Pesilat yang memenuhi syarat sesi latihan dan tempoh bengkung layak menduduki ujian Putih, Hijau dan Merah.',
      highlight: true,
    },
    {
      id: 'ann-2',
      type: 'Kejohanan',
      title: 'Kejohanan Silat Terbuka Lembah Klang',
      eventDate: '2027-01-16',
      timeLabel: '8:00 PG – 6:00 PTG',
      dateLabel: 'Sabtu, 16 Januari 2027 · 8:00 PG – 6:00 PTG',
      location: 'Stadium Titiwangsa, Kuala Lumpur',
      summary: 'Pendaftaran kategori Olahraga & Seni dibuka kepada pesilat Bengkung Hijau ke atas.',
    },
    {
      id: 'ann-3',
      type: 'Majlis',
      title: 'Majlis Perlimau Tapak & Khatam Keris',
      eventDate: '2026-12-25',
      timeLabel: '9:00 MLM',
      dateLabel: 'Jumaat, 25 Disember 2026 · 9:00 MLM',
      location: 'Gelanggang Induk Seri Petaling',
      summary: 'Semua pesilat baharu dan ibu bapa dijemput hadir dengan pakaian silat lengkap.',
    },
  ],
}

type Listener = () => void

class SilatRepository {
  private state: SilatStoreState
  private listeners = new Set<Listener>()

  constructor() {
    this.state = this.loadInitialState()
  }

  private loadInitialState(): SilatStoreState {
    if (typeof window === 'undefined') return INITIAL_STATE
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return INITIAL_STATE
      const parsed = JSON.parse(raw) as SilatStoreState
      if (!parsed || !Array.isArray(parsed.pesilatList)) return INITIAL_STATE
      return parsed
    } catch {
      return INITIAL_STATE
    }
  }

  private persistAndNotify() {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state))
      } catch {
        // Ignore storage quota errors
      }
    }
    for (const listener of this.listeners) {
      listener()
    }
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getSnapshot = (): SilatStoreState => {
    return this.state
  }

  toggleCheckIn(pesilatId: string): Pesilat | null {
    let updatedMember: Pesilat | null = null
    const nowTime = new Date().toLocaleTimeString('ms-MY', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).toUpperCase()

    const nextList = this.state.pesilatList.map((member) => {
      if (member.id !== pesilatId) return member
      const nextCheckedIn = !member.checkedInTonight
      updatedMember = {
        ...member,
        checkedInTonight: nextCheckedIn,
        lastCheckInTime: nextCheckedIn ? nowTime : undefined,
        sessionsCompletedInGrade: nextCheckedIn
          ? member.sessionsCompletedInGrade + 1
          : Math.max(0, member.sessionsCompletedInGrade - 1),
        totalSessions: nextCheckedIn
          ? member.totalSessions + 1
          : Math.max(0, member.totalSessions - 1),
      }
      return updatedMember
    })

    if (!updatedMember) return null
    this.state = { ...this.state, pesilatList: nextList }
    this.persistAndNotify()
    return updatedMember
  }

  checkInByCode(memberCode: string): { ok: boolean; member?: Pesilat; alreadyCheckedIn?: boolean } {
    const normalized = memberCode.trim().toUpperCase()
    const target = this.state.pesilatList.find(
      (m) => m.memberCode.toUpperCase() === normalized || m.id.toUpperCase() === normalized,
    )
    if (!target) return { ok: false }
    if (target.checkedInTonight) {
      return { ok: true, member: target, alreadyCheckedIn: true }
    }
    const updated = this.toggleCheckIn(target.id)
    return { ok: Boolean(updated), member: updated ?? target, alreadyCheckedIn: false }
  }

  markFeePaid(pesilatId: string): Pesilat | null {
    let updatedMember: Pesilat | null = null
    const todayIso = new Date().toISOString().slice(0, 10)

    const nextList = this.state.pesilatList.map((member) => {
      if (member.id !== pesilatId) return member
      updatedMember = {
        ...member,
        feeStatus: 'Lunas',
        lastPaidDate: todayIso,
      }
      return updatedMember
    })

    if (!updatedMember) return null
    this.state = { ...this.state, pesilatList: nextList }
    this.persistAndNotify()
    return updatedMember
  }

  toggleFeeStatus(pesilatId: string): Pesilat | null {
    let updatedMember: Pesilat | null = null
    const todayIso = new Date().toISOString().slice(0, 10)

    const nextList = this.state.pesilatList.map((member) => {
      if (member.id !== pesilatId) return member
      const nextStatus = member.feeStatus === 'Lunas' ? 'Tertunggak' : 'Lunas'
      updatedMember = {
        ...member,
        feeStatus: nextStatus,
        lastPaidDate: nextStatus === 'Lunas' ? todayIso : member.lastPaidDate,
      }
      return updatedMember
    })

    if (!updatedMember) return null
    this.state = { ...this.state, pesilatList: nextList }
    this.persistAndNotify()
    return updatedMember
  }

  registerPesilat(payload: NewPesilatPayload): Pesilat {
    const todayIso = new Date().toISOString().slice(0, 10)
    const seq = 100 + this.state.pesilatList.length + 1
    const prefix = payload.category === 'Jurulatih' ? 'SPGS-JR' : 'SPGS-26'
    const newMember: Pesilat = {
      id: `${payload.category === 'Jurulatih' ? 'jur' : 'pes'}-${Date.now()}`,
      memberCode: `${prefix}-${seq}`,
      fullName: payload.fullName.trim(),
      guardianName: payload.guardianName?.trim() || undefined,
      phone: payload.phone.replace(/[^\d]/g, ''),
      category: payload.category,
      bengkung: payload.bengkung,
      joinedDate: todayIso,
      bengkungSince: todayIso,
      sessionsCompletedInGrade: 0,
      totalSessions: 0,
      feeStatus: payload.category === 'Jurulatih' ? 'Lunas' : 'Tertunggak',
      monthlyFeeRM: payload.category === 'Jurulatih' ? 0 : payload.monthlyFeeRM,
      feeMonthLabel: this.state.meta.currentMonthLabel,
      checkedInTonight: false,
      status: 'Aktif',
    }

    this.state = {
      ...this.state,
      pesilatList: [newMember, ...this.state.pesilatList],
    }
    this.persistAndNotify()
    return newMember
  }

  updatePesilat(pesilatId: string, payload: UpdatePesilatPayload): Pesilat | null {
    let updatedMember: Pesilat | null = null
    const todayIso = new Date().toISOString().slice(0, 10)

    const nextList = this.state.pesilatList.map((member) => {
      if (member.id !== pesilatId) return member
      const bengkungChanged = member.bengkung !== payload.bengkung
      const isJurulatih = payload.category === 'Jurulatih'
      updatedMember = {
        ...member,
        fullName: payload.fullName.trim(),
        guardianName: isJurulatih ? undefined : payload.guardianName?.trim() || undefined,
        phone: payload.phone.replace(/[^\d]/g, ''),
        category: payload.category,
        bengkung: payload.bengkung,
        bengkungSince: bengkungChanged ? todayIso : member.bengkungSince,
        status: payload.status,
        monthlyFeeRM: isJurulatih ? 0 : Math.max(0, payload.monthlyFeeRM),
        feeStatus: isJurulatih ? 'Lunas' : payload.feeStatus,
        lastPaidDate:
          !isJurulatih && payload.feeStatus === 'Lunas' && member.feeStatus !== 'Lunas'
            ? todayIso
            : member.lastPaidDate,
        sessionsCompletedInGrade: Math.max(0, payload.sessionsCompletedInGrade),
        totalSessions: Math.max(0, payload.totalSessions),
      }
      return updatedMember
    })

    if (!updatedMember) return null
    this.state = { ...this.state, pesilatList: nextList }
    this.persistAndNotify()
    return updatedMember
  }

  deletePesilat(pesilatId: string): boolean {
    const exists = this.state.pesilatList.some((m) => m.id === pesilatId)
    if (!exists) return false
    this.state = {
      ...this.state,
      pesilatList: this.state.pesilatList.filter((m) => m.id !== pesilatId),
    }
    this.persistAndNotify()
    return true
  }

  buildWhatsAppReminderText(member: Pesilat): string {
    const recipient = member.guardianName ? `Tuan/Puan ${member.guardianName}` : `Saudara/i ${member.fullName}`
    return [
      `Assalamualaikum ${recipient},`,
      '',
      `Ini adalah peringatan mesra yuran bulanan *${this.state.meta.branchName}* bagi bulan *${member.feeMonthLabel}*:`,
      `• Nama Pesilat: ${member.fullName} (${member.memberCode})`,
      `• Tahap: Bengkung ${member.bengkung}`,
      `• Jumlah Yuran: RM${member.monthlyFeeRM.toFixed(2)}`,
      '',
      `Mohon maklumkan atau kongsikan resit setelah bayaran dibuat agar status yuran dapat dikemas kini kepada *Lunas*. Terima kasih atas kerjasama.`,
      '',
      `— ${this.state.meta.name}`,
    ].join('\n')
  }

  buildWhatsAppUrl(member: Pesilat, customMessage?: string): string {
    const text = customMessage ?? this.buildWhatsAppReminderText(member)
    const digits = member.phone.replace(/[^\d]/g, '')
    const phone = digits.startsWith('0') ? `6${digits}` : digits
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
  }

  addAnnouncement(payload: NewAnnouncementPayload): Announcement {
    const created: Announcement = {
      id: `ann-${Date.now()}`,
      type: payload.type,
      title: payload.title.trim(),
      eventDate: payload.eventDate,
      timeLabel: payload.timeLabel?.trim() || undefined,
      dateLabel: payload.dateLabel.trim(),
      location: payload.location.trim(),
      summary: payload.summary.trim(),
      highlight: Boolean(payload.highlight),
    }

    this.state = {
      ...this.state,
      announcements: [created, ...this.state.announcements],
    }
    this.persistAndNotify()
    return created
  }

  updateAnnouncement(id: string, payload: NewAnnouncementPayload): Announcement | null {
    let updatedItem: Announcement | null = null
    const nextList = this.state.announcements.map((item) => {
      if (item.id !== id) return item
      updatedItem = {
        ...item,
        type: payload.type,
        title: payload.title.trim(),
        eventDate: payload.eventDate,
        timeLabel: payload.timeLabel?.trim() || undefined,
        dateLabel: payload.dateLabel.trim(),
        location: payload.location.trim(),
        summary: payload.summary.trim(),
        highlight: Boolean(payload.highlight),
      }
      return updatedItem
    })

    if (!updatedItem) return null
    this.state = {
      ...this.state,
      announcements: nextList,
    }
    this.persistAndNotify()
    return updatedItem
  }

  deleteAnnouncement(id: string) {
    this.state = {
      ...this.state,
      announcements: this.state.announcements.filter((item) => item.id !== id),
    }
    this.persistAndNotify()
  }

  resetDemoData() {
    this.state = INITIAL_STATE
    this.persistAndNotify()
  }
}

export const silatRepository = new SilatRepository()
