import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import { useThemeController } from '@/controllers/useThemeController'
import { computeGradingReadiness } from '@/models/bengkungModel'
import { silatRepository } from '@/models/silatRepository'
import { notify } from '@/views/components/ToastHost'
import type {
  BengkungLevel,
  FeeStatus,
  NewAnnouncementPayload,
  NewPesilatPayload,
  Pesilat,
  UpdatePesilatPayload,
  UserRole,
} from '@/models/types'

export type BeltFilter = 'Semua' | BengkungLevel
export type FeeFilter = 'Semua' | FeeStatus
export type AdminPage = 'utama' | 'yuran' | 'edit_pesilat'

export function useDashboardController() {
  const store = useSyncExternalStore(
    silatRepository.subscribe,
    silatRepository.getSnapshot,
    silatRepository.getSnapshot,
  )

  const themeController = useThemeController()

  const [role, setRole] = useState<UserRole>('jurulatih_admin')
  const [adminPage, setAdminPage] = useState<AdminPage>('utama')
  const [editingPesilatId, setEditingPesilatId] = useState<string | null>(null)
  const [selectedParentPesilatId, setSelectedParentPesilatId] = useState<string>('pes-002')
  const [beltFilter, setBeltFilter] = useState<BeltFilter>('Semua')
  const [feeFilter, setFeeFilter] = useState<FeeFilter>('Semua')
  const [searchQuery, setSearchQuery] = useState<string>('')

  // Modal / Dialog states managed cleanly by the controller
  const [isCheckInOpen, setIsCheckInOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false)
  const [activeDigitalIdMember, setActiveDigitalIdMember] = useState<Pesilat | null>(null)
  const [activeWhatsAppMember, setActiveWhatsAppMember] = useState<Pesilat | null>(null)

  // Derived operational metrics
  const metrics = useMemo(() => {
    const activeMembers = store.pesilatList.filter((m) => m.status === 'Aktif')
    const checkedInCount = activeMembers.filter((m) => m.checkedInTonight).length
    const feePayingMembers = activeMembers.filter((m) => m.category === 'Pesilat')
    const pendingFeeMembers = feePayingMembers.filter((m) => m.feeStatus === 'Tertunggak')
    const paidFeeMembers = feePayingMembers.filter((m) => m.feeStatus === 'Lunas')
    const pendingRM = pendingFeeMembers.reduce((sum, m) => sum + m.monthlyFeeRM, 0)
    const collectedRM = paidFeeMembers.reduce((sum, m) => sum + m.monthlyFeeRM, 0)
    const gradingReadyCount = feePayingMembers.filter(
      (m) => computeGradingReadiness(m).isReadyForGrading,
    ).length

    return {
      totalActive: activeMembers.length,
      checkedInCount,
      attendanceRate:
        activeMembers.length > 0
          ? Math.round((checkedInCount / activeMembers.length) * 100)
          : 0,
      pendingFeeCount: pendingFeeMembers.length,
      paidFeeCount: paidFeeMembers.length,
      pendingRM,
      collectedRM,
      gradingReadyCount,
    }
  }, [store.pesilatList])

  const pendingFeeList = useMemo(
    () =>
      store.pesilatList.filter(
        (m) => m.category === 'Pesilat' && m.feeStatus === 'Tertunggak',
      ),
    [store.pesilatList],
  )

  const filteredRoster = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return store.pesilatList.filter((member) => {
      if (beltFilter !== 'Semua' && member.bengkung !== beltFilter) return false
      if (!q) return true
      return (
        member.fullName.toLowerCase().includes(q) ||
        member.memberCode.toLowerCase().includes(q) ||
        (member.guardianName?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [store.pesilatList, beltFilter, searchQuery])

  const pesilatOnlyList = useMemo(
    () => store.pesilatList.filter((m) => m.category === 'Pesilat'),
    [store.pesilatList],
  )

  const activeParentPesilat = useMemo(() => {
    return (
      store.pesilatList.find((m) => m.id === selectedParentPesilatId) ??
      pesilatOnlyList[0] ??
      store.pesilatList[0]
    )
  }, [store.pesilatList, selectedParentPesilatId, pesilatOnlyList])

  const editingPesilat = useMemo(
    () => store.pesilatList.find((m) => m.id === editingPesilatId) ?? null,
    [store.pesilatList, editingPesilatId],
  )

  // Controller Actions (1-2 click workflows)
  const handleToggleCheckIn = useCallback((pesilatId: string) => {
    const updated = silatRepository.toggleCheckIn(pesilatId)
    if (!updated) return
    if (updated.checkedInTonight) {
      notify.success(`${updated.fullName} direkod hadir`, {
        description: `Sesi Malam Ini · ${updated.lastCheckInTime}`,
      })
    } else {
      notify.info(`Kehadiran ${updated.fullName} dibatalkan`)
    }
  }, [])

  const handleMarkFeePaid = useCallback((pesilatId: string) => {
    const updated = silatRepository.markFeePaid(pesilatId)
    if (!updated) return
    notify.success(`Yuran ${updated.fullName} dikemas kini: Lunas`, {
      description: `RM${updated.monthlyFeeRM.toFixed(2)} · ${updated.feeMonthLabel}`,
    })
  }, [])

  const handleToggleFeeStatus = useCallback((pesilatId: string) => {
    const updated = silatRepository.toggleFeeStatus(pesilatId)
    if (!updated) return
    if (updated.feeStatus === 'Lunas') {
      notify.success(`Status yuran ${updated.fullName}: Lunas`)
    } else {
      notify.warning(`Status yuran ${updated.fullName}: Tertunggak`)
    }
  }, [])

  const handleRegisterPesilat = useCallback((payload: NewPesilatPayload) => {
    const created = silatRepository.registerPesilat(payload)
    setIsRegisterOpen(false)
    notify.success(`${created.fullName} berjaya didaftarkan`, {
      description: `Kod Ahli: ${created.memberCode} · Bengkung ${created.bengkung}`,
    })
    return created
  }, [])

  const handleCreateAnnouncement = useCallback((payload: NewAnnouncementPayload) => {
    const created = silatRepository.addAnnouncement(payload)
    setIsCreateEventOpen(false)
    notify.success(`Acara "${created.title}" berjaya ditambah`, {
      description: `${created.type} · ${created.dateLabel}`,
    })
    return created
  }, [])

  const handleDeleteAnnouncement = useCallback((id: string) => {
    silatRepository.deleteAnnouncement(id)
    notify.info('Acara telah dipadam daripada senarai')
  }, [])

  const handleOpenEditPesilat = useCallback((member: Pesilat) => {
    setRole('jurulatih_admin')
    setEditingPesilatId(member.id)
    setAdminPage('edit_pesilat')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleUpdatePesilat = useCallback((pesilatId: string, payload: UpdatePesilatPayload) => {
    const updated = silatRepository.updatePesilat(pesilatId, payload)
    if (!updated) return null
    notify.success(`Maklumat ${updated.fullName} berjaya dikemas kini`, {
      description: `Bengkung ${updated.bengkung} · ${updated.status}`,
    })
    setAdminPage('utama')
    setEditingPesilatId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return updated
  }, [])

  const handleDeletePesilat = useCallback((pesilatId: string) => {
    const target = store.pesilatList.find((m) => m.id === pesilatId)
    const removed = silatRepository.deletePesilat(pesilatId)
    if (!removed) return
    notify.info(`${target?.fullName ?? 'Ahli'} telah dipadam daripada senarai`)
    setAdminPage('utama')
    setEditingPesilatId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [store.pesilatList])

  const handleFocusPendingFees = useCallback(() => {
    setRole('jurulatih_admin')
    setAdminPage('yuran')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleOpenAdminHome = useCallback(() => {
    setRole('jurulatih_admin')
    setAdminPage('utama')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const buildWhatsAppDraft = useCallback((member: Pesilat) => {
    return silatRepository.buildWhatsAppReminderText(member)
  }, [])

  const buildWhatsAppLink = useCallback((member: Pesilat, customText?: string) => {
    return silatRepository.buildWhatsAppUrl(member, customText)
  }, [])

  const handleResetDemo = useCallback(() => {
    silatRepository.resetDemoData()
    notify.info('Data demo gelanggang telah ditetapkan semula')
  }, [])

  return {
    // Theme
    theme: themeController.theme,
    isDark: themeController.isDark,
    toggleTheme: themeController.toggleTheme,

    // Model state
    meta: store.meta,
    tonightsSession: store.tonightsSession,
    pesilatList: store.pesilatList,
    pesilatOnlyList,
    announcements: store.announcements,
    metrics,
    pendingFeeList,
    filteredRoster,
    activeParentPesilat,
    editingPesilat,

    // View state
    role,
    setRole,
    adminPage,
    setAdminPage,
    selectedParentPesilatId,
    setSelectedParentPesilatId,
    beltFilter,
    setBeltFilter,
    feeFilter,
    setFeeFilter,
    searchQuery,
    setSearchQuery,

    // Modal controllers
    isCheckInOpen,
    setIsCheckInOpen,
    isRegisterOpen,
    setIsRegisterOpen,
    isCreateEventOpen,
    setIsCreateEventOpen,
    activeDigitalIdMember,
    setActiveDigitalIdMember,
    activeWhatsAppMember,
    setActiveWhatsAppMember,

    // Operations
    handleToggleCheckIn,
    handleMarkFeePaid,
    handleToggleFeeStatus,
    handleRegisterPesilat,
    handleOpenEditPesilat,
    handleUpdatePesilat,
    handleDeletePesilat,
    handleCreateAnnouncement,
    handleDeleteAnnouncement,
    handleFocusPendingFees,
    handleOpenAdminHome,
    buildWhatsAppDraft,
    buildWhatsAppLink,
    handleResetDemo,
  }
}

export type DashboardController = ReturnType<typeof useDashboardController>
