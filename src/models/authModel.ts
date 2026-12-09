import type { Pesilat } from './types'

export type AuthPortalRole = 'admin' | 'parent'

export interface AuthSession {
  role: AuthPortalRole
  identifier: string
  displayName: string
  pesilatId?: string
  loggedInAt: string
}

export interface DummyCredentialHint {
  role: AuthPortalRole
  label: string
  identifier: string
  password: string
  description: string
}

const AUTH_STORAGE_KEY = 'spgs_mreka_auth_v1'

export const DUMMY_CREDENTIALS: DummyCredentialHint[] = [
  {
    role: 'admin',
    label: 'Jurulatih / Admin',
    identifier: 'admin@silat.my',
    password: 'admin123',
    description: 'Cikgu Razak bin Osman (Akses penuh gelanggang)',
  },
  {
    role: 'parent',
    label: 'Pesilat / Ibu Bapa',
    identifier: 'waris@silat.my',
    password: 'waris123',
    description: 'Puan Faridah · Waris Nur Aina Batrisyia',
  },
]

export function loadStoredSession(): AuthSession | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthSession
    if (!parsed || (parsed.role !== 'admin' && parsed.role !== 'parent')) return null
    return parsed
  } catch {
    return null
  }
}

export function saveStoredSession(session: AuthSession | null) {
  if (typeof window === 'undefined') return
  try {
    if (!session) {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    } else {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
    }
  } catch {
    // ignore storage errors
  }
}

export function authenticateDummy(
  identifierRaw: string,
  passwordRaw: string,
  pesilatList: Pesilat[],
): { ok: true; session: AuthSession } | { ok: false; error: string } {
  const identifier = identifierRaw.trim().toLowerCase()
  const password = passwordRaw.trim()

  if (!identifier || !password) {
    return { ok: false, error: 'Sila masukkan e-mel/kod ahli dan kata laluan.' }
  }

  // Admin dummy account
  if (
    (identifier === 'admin@silat.my' || identifier === 'admin' || identifier === 'spgs-jr-001') &&
    password === 'admin123'
  ) {
    return {
      ok: true,
      session: {
        role: 'admin',
        identifier: 'admin@silat.my',
        displayName: 'Cikgu Razak bin Osman',
        loggedInAt: new Date().toISOString(),
      },
    }
  }

  // Parent dummy account
  if (
    (identifier === 'waris@silat.my' || identifier === 'parent' || identifier === 'waris') &&
    password === 'waris123'
  ) {
    return {
      ok: true,
      session: {
        role: 'parent',
        identifier: 'waris@silat.my',
        displayName: 'Puan Faridah binti Yusof',
        pesilatId: 'pes-002',
        loggedInAt: new Date().toISOString(),
      },
    }
  }

  // Also allow logging in with any Pesilat memberCode + "waris123" or "silat123"
  const matchedMember = pesilatList.find(
    (m) => m.category === 'Pesilat' && m.memberCode.toLowerCase() === identifier,
  )
  if (matchedMember && (password === 'waris123' || password === 'silat123')) {
    return {
      ok: true,
      session: {
        role: 'parent',
        identifier: matchedMember.memberCode,
        displayName: matchedMember.guardianName ?? matchedMember.fullName,
        pesilatId: matchedMember.id,
        loggedInAt: new Date().toISOString(),
      },
    }
  }

  return {
    ok: false,
    error:
      'E-mel/kod ahli atau kata laluan tidak sah. Cuba admin@silat.my / admin123 atau waris@silat.my / waris123.',
  }
}
