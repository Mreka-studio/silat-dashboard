import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { useThemeController } from '@/controllers/useThemeController'
import {
  authenticateDummy,
  loadStoredSession,
  saveStoredSession,
  type AuthSession,
} from '@/models/authModel'
import { computeGradingReadiness } from '@/models/bengkungModel'
import { getNearestUpcomingEvent, sortAnnouncementsByDate } from '@/models/eventDateModel'
import { getMemberGelanggangIds, type GelanggangId } from '@/models/gelanggangModel'
import { silatRepository } from '@/models/silatRepository'
import { notify } from '@/views/components/ToastHost'
import type {
  Announcement,
  BengkungLevel,
  FeeStatus,
  MonthlyRankings,
  NewAnnouncementPayload,
  NewPesilatPayload,
  Pesilat,
  UpdatePesilatPayload,
  UserRole,
} from '@/models/types'

export type BeltFilter = 'Semua' | BengkungLevel
export type GelanggangFilter = 'Semua' | GelanggangId
export type FeeFilter = 'Semua' | FeeStatus
export type PortalRoute = 'login' | 'admin' | 'parent'
export type AdminPage = 'utama' | 'yuran' | 'edit_pesilat'

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')

function stripBase(pathname: string): string {
  if (BASE_PATH && pathname.toLowerCase().startsWith(BASE_PATH.toLowerCase())) {
    const rest = pathname.slice(BASE_PATH.length)
    return rest || '/'
  }
  return pathname || '/'
}

function withBase(subPath: string): string {
  const normalized = subPath.startsWith('/') ? subPath : `/${subPath}`
  return `${BASE_PATH}${normalized}`
}

function parsePortalFromPath(pathname: string): PortalRoute {
  const clean = stripBase(pathname).replace(/\/+$/, '').toLowerCase()
  if (clean.startsWith('/admin')) return 'admin'
  if (clean.startsWith('/parent')) return 'parent'
  return 'login'
}

export function useDashboardController() {
  const store = useSyncExternalStore(
    silatRepository.subscribe,
    silatRepository.getSnapshot,
    silatRepository.getSnapshot,
  )

  const themeController = useThemeController()

  const [authSession, setAuthSession] = useState<AuthSession | null>(() => loadStoredSession())
  const [portal, setPortal] = useState<PortalRoute>(() => {
    if (typeof window === 'undefined') return 'login'
    const session = loadStoredSession()
    const pathPortal = parsePortalFromPath(window.location.pathname)
    if (!session) return 'login'
    if (pathPortal === 'login') return session.role
    if (pathPortal !== session.role) return session.role
    return pathPortal
  })
  const [adminPage, setAdminPage] = useState<AdminPage>(() => {
    if (typeof window === 'undefined') return 'utama'
    return stripBase(window.location.pathname).startsWith('/admin/yuran') ? 'yuran' : 'utama'
  })
  const [editingPesilatId, setEditingPesilatId] = useState<string | null>(null)
  const [selectedParentPesilatId, setSelectedParentPesilatId] = useState<string>(() => {
    const session = loadStoredSession()
    return session?.pesilatId ?? 'pes-002'
  })

  const role: UserRole = portal === 'parent' ? 'pesilat_parent' : 'jurulatih_admin'

  useEffect(() => {
    if (typeof window === 'undefined') return
    const currentSubPath = stripBase(window.location.pathname)
    const targetInitial =
      !authSession
        ? withBase('/login')
        : portal === 'admin'
          ? currentSubPath.startsWith('/admin')
            ? window.location.pathname
            : withBase('/admin')
          : withBase('/parent')

    if (window.location.pathname !== targetInitial) {
      window.history.replaceState(null, '', targetInitial)
    }

    const handlePopState = () => {
      const currentSession = loadStoredSession()
      if (!currentSession) {
        setPortal('login')
        return
      }
      const nextPortal = parsePortalFromPath(window.location.pathname)
      if (nextPortal === 'login' || nextPortal !== currentSession.role) {
        setPortal(currentSession.role)
        window.history.replaceState(null, '', withBase(`/${currentSession.role}`))
        return
      }
      setPortal(nextPortal)
      if (nextPortal === 'admin') {
        setAdminPage(
          stripBase(window.location.pathname).startsWith('/admin/yuran') ? 'yuran' : 'utama',
        )
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [authSession, portal])

  const navigateToPortal = useCallback((nextPortal: PortalRoute) => {
    setPortal(nextPortal)
    if (nextPortal === 'admin') {
      setAdminPage('utama')
      setEditingPesilatId(null)
    }
    if (typeof window !== 'undefined') {
      const targetPath = withBase(nextPortal === 'login' ? '/login' : `/${nextPortal}`)
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const handleLogin = useCallback(
    (identifier: string, password: string): { ok: boolean; error?: string } => {
      const result = authenticateDummy(identifier, password, store.pesilatList)
      if (!result.ok) {
        return { ok: false, error: result.error }
      }
      saveStoredSession(result.session)
      setAuthSession(result.session)
      if (result.session.pesilatId) {
        setSelectedParentPesilatId(result.session.pesilatId)
      }
      navigateToPortal(result.session.role)
      notify.success(`Selamat datang, ${result.session.displayName}`, {
        description:
          result.session.role === 'admin'
            ? 'Log masuk ke Portal Jurulatih / Admin'
            : 'Log masuk ke Portal Pesilat / Ibu Bapa',
      })
      return { ok: true }
    },
    [store.pesilatList, navigateToPortal],
  )

  const handleLogout = useCallback(() => {
    saveStoredSession(null)
    setAuthSession(null)
    navigateToPortal('login')
    notify.info('Anda telah log keluar')
  }, [navigateToPortal])

  const setRole = useCallback(
    (nextRole: UserRole) => {
      navigateToPortal(nextRole === 'pesilat_parent' ? 'parent' : 'admin')
    },
    [navigateToPortal],
  )
  const [beltFilter, setBeltFilter] = useState<BeltFilter>('Semua')
  const [gelanggangFilter, setGelanggangFilter] = useState<GelanggangFilter>('Semua')
  const [feeFilter, setFeeFilter] = useState<FeeFilter>('Semua')
  const [searchQuery, setSearchQuery] = useState<string>('')

  // Modal / Dialog states managed cleanly by the controller
  const [isCheckInOpen, setIsCheckInOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false)
  const [isEditRankingOpen, setIsEditRankingOpen] = useState(false)
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)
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
      if (
        gelanggangFilter !== 'Semua' &&
        !getMemberGelanggangIds(member).includes(gelanggangFilter)
      ) {
        return false
      }
      if (!q) return true
      return (
        member.fullName.toLowerCase().includes(q) ||
        member.memberCode.toLowerCase().includes(q) ||
        (member.icNumber?.toLowerCase().includes(q) ?? false) ||
        (member.guardianName?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [store.pesilatList, beltFilter, gelanggangFilter, searchQuery])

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

  const sortedAnnouncements = useMemo(
    () => sortAnnouncementsByDate(store.announcements),
    [store.announcements],
  )

  const nearestEvent = useMemo(
    () => getNearestUpcomingEvent(store.announcements),
    [store.announcements],
  )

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

  const handleUpdateRankings = useCallback((nextRankings: MonthlyRankings) => {
    silatRepository.updateRankings(nextRankings)
    setIsEditRankingOpen(false)
    notify.success('Carta Ranking Bulanan berjaya dikemas kini', {
      description: nextRankings.monthLabel,
    })
  }, [])

  const handleOpenCreateAnnouncement = useCallback(() => {
    setEditingAnnouncement(null)
    setIsCreateEventOpen(true)
  }, [])

  const handleOpenEditAnnouncement = useCallback((item: Announcement) => {
    setEditingAnnouncement(item)
    setIsCreateEventOpen(true)
  }, [])

  const handleCloseAnnouncementModal = useCallback(() => {
    setIsCreateEventOpen(false)
    setEditingAnnouncement(null)
  }, [])

  const handleCreateAnnouncement = useCallback((payload: NewAnnouncementPayload) => {
    const created = silatRepository.addAnnouncement(payload)
    setIsCreateEventOpen(false)
    setEditingAnnouncement(null)
    notify.success(`Acara "${created.title}" berjaya ditambah`, {
      description: `${created.type} · ${created.dateLabel}`,
    })
    return created
  }, [])

  const handleUpdateAnnouncement = useCallback((id: string, payload: NewAnnouncementPayload) => {
    const updated = silatRepository.updateAnnouncement(id, payload)
    if (!updated) return null
    setIsCreateEventOpen(false)
    setEditingAnnouncement(null)
    notify.success(`Acara "${updated.title}" berjaya dikemas kini`, {
      description: `${updated.type} · ${updated.dateLabel}`,
    })
    return updated
  }, [])

  const handleDeleteAnnouncement = useCallback((id: string) => {
    silatRepository.deleteAnnouncement(id)
    notify.info('Acara telah dipadam daripada senarai')
  }, [])

  const handleOpenEditPesilat = useCallback((member: Pesilat) => {
    setPortal('admin')
    setEditingPesilatId(member.id)
    setAdminPage('edit_pesilat')
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', withBase(`/admin/pesilat/${member.id}`))
    }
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
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', withBase('/admin'))
    }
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
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', withBase('/admin'))
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [store.pesilatList])

  const handleFocusPendingFees = useCallback(() => {
    setPortal('admin')
    setAdminPage('yuran')
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', withBase('/admin/yuran'))
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleOpenAdminHome = useCallback(() => {
    setPortal('admin')
    setAdminPage('utama')
    setEditingPesilatId(null)
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', withBase('/admin'))
    }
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
    announcements: sortedAnnouncements,
    rankings: store.rankings,
    nearestEvent,
    metrics,
    pendingFeeList,
    filteredRoster,
    activeParentPesilat,
    editingPesilat,

    // Auth & View state
    authSession,
    handleLogin,
    handleLogout,
    portal,
    navigateToPortal,
    role,
    setRole,
    adminPage,
    setAdminPage,
    selectedParentPesilatId,
    setSelectedParentPesilatId,
    beltFilter,
    setBeltFilter,
    gelanggangFilter,
    setGelanggangFilter,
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
    isEditRankingOpen,
    setIsEditRankingOpen,
    editingAnnouncement,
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
    handleUpdateRankings,
    handleOpenCreateAnnouncement,
    handleOpenEditAnnouncement,
    handleCloseAnnouncementModal,
    handleCreateAnnouncement,
    handleUpdateAnnouncement,
    handleDeleteAnnouncement,
    handleFocusPendingFees,
    handleOpenAdminHome,
    buildWhatsAppDraft,
    buildWhatsAppLink,
    handleResetDemo,
  }
}

export type DashboardController = ReturnType<typeof useDashboardController>
