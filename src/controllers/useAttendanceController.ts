import { useCallback, useMemo, useState } from 'react'
import { silatRepository } from '@/models/silatRepository'
import type { Pesilat } from '@/models/types'
import { notify } from '@/views/components/ToastHost'

export type CheckInMode = 'roll_call' | 'qr_scan'

export function useAttendanceController(pesilatList: Pesilat[]) {
  const [mode, setMode] = useState<CheckInMode>('roll_call')
  const [rollSearch, setRollSearch] = useState('')
  const [qrInput, setQrInput] = useState('')
  const [lastScanned, setLastScanned] = useState<{
    status: 'success' | 'already' | 'error'
    message: string
    member?: Pesilat
  } | null>(null)

  const filteredRollCall = useMemo(() => {
    const q = rollSearch.trim().toLowerCase()
    const sorted = [...pesilatList].sort((a, b) => {
      // Show not-yet-checked-in first for fastest roll-call
      if (a.checkedInTonight !== b.checkedInTonight) {
        return a.checkedInTonight ? 1 : -1
      }
      return a.fullName.localeCompare(b.fullName)
    })
    if (!q) return sorted
    return sorted.filter(
      (m) =>
        m.fullName.toLowerCase().includes(q) ||
        m.memberCode.toLowerCase().includes(q) ||
        m.bengkung.toLowerCase().includes(q),
    )
  }, [pesilatList, rollSearch])

  const submitQrScan = useCallback((rawCode: string) => {
    const code = rawCode.trim()
    if (!code) return
    const result = silatRepository.checkInByCode(code)
    if (!result.ok || !result.member) {
      setLastScanned({
        status: 'error',
        message: `Kod "${code}" tidak ditemui dalam senarai gelanggang.`,
      })
      notify.error('Kod QR tidak sah', {
        description: `Tiada ahli dengan kod ${code}.`,
      })
      return
    }

    if (result.alreadyCheckedIn) {
      setLastScanned({
        status: 'already',
        message: `${result.member.fullName} sudah direkod hadir (${result.member.lastCheckInTime ?? 'Terkini'}).`,
        member: result.member,
      })
      notify.info(`${result.member.fullName} sudah hadir`)
    } else {
      setLastScanned({
        status: 'success',
        message: `Berjaya! ${result.member.fullName} direkod hadir pada ${result.member.lastCheckInTime}.`,
        member: result.member,
      })
      notify.success(`Imbasan QR berjaya: ${result.member.fullName}`)
    }
    setQrInput('')
  }, [])

  const simulateQuickQrScan = useCallback(() => {
    const nextAbsent = pesilatList.find((m) => !m.checkedInTonight)
    if (!nextAbsent) {
      notify.info('Semua ahli aktif sudah direkod hadir malam ini!')
      return
    }
    submitQrScan(nextAbsent.memberCode)
  }, [pesilatList, submitQrScan])

  return {
    mode,
    setMode,
    rollSearch,
    setRollSearch,
    qrInput,
    setQrInput,
    lastScanned,
    filteredRollCall,
    submitQrScan,
    simulateQuickQrScan,
  }
}
