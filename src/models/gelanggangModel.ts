export type GelanggangId = 'greenwood_cendana' | 'gempur_khas'

export interface GelanggangInfo {
  id: GelanggangId
  name: string
  shortName: string
  location: string
  fullLabel: string
}

export const GELANGGANG_LIST: GelanggangInfo[] = [
  {
    id: 'greenwood_cendana',
    name: 'Gelanggang Silat Greenwood Cendana',
    shortName: 'Greenwood Cendana',
    location: 'Bandar Baru Salak Tinggi',
    fullLabel: 'Gelanggang Silat Greenwood Cendana (Bandar Baru Salak Tinggi)',
  },
  {
    id: 'gempur_khas',
    name: 'Gelanggang Gempur Khas',
    shortName: 'Gempur Khas',
    location: 'Seksyen 7, Bandar Baru Bangi',
    fullLabel: 'Gelanggang Gempur Khas (Seksyen 7, Bandar Baru Bangi)',
  },
]

export const GELANGGANG_MAP: Record<GelanggangId, GelanggangInfo> = {
  greenwood_cendana: GELANGGANG_LIST[0],
  gempur_khas: GELANGGANG_LIST[1],
}

export function getGelanggangInfo(id?: GelanggangId): GelanggangInfo {
  if (id && GELANGGANG_MAP[id]) return GELANGGANG_MAP[id]
  return GELANGGANG_MAP.gempur_khas
}

export function getMemberGelanggangIds(member: {
  gelanggang?: GelanggangId
  gelanggangList?: GelanggangId[]
  category?: string
}): GelanggangId[] {
  if (member.category === 'Jurulatih' && member.gelanggangList && member.gelanggangList.length > 0) {
    const unique = Array.from(new Set(member.gelanggangList.filter((id) => Boolean(GELANGGANG_MAP[id]))))
    if (unique.length > 0) return unique
  }
  return [member.gelanggang && GELANGGANG_MAP[member.gelanggang] ? member.gelanggang : 'gempur_khas']
}

export function formatMemberGelanggangShort(member: {
  gelanggang?: GelanggangId
  gelanggangList?: GelanggangId[]
  category?: string
}): string {
  const ids = getMemberGelanggangIds(member)
  return ids.map((id) => getGelanggangInfo(id).shortName).join(' & ')
}

export function formatMemberGelanggangHeader(member: {
  gelanggang?: GelanggangId
  gelanggangList?: GelanggangId[]
  category?: string
}): { title: string; subtitle: string } {
  const ids = getMemberGelanggangIds(member)
  if (ids.length > 1) {
    return {
      title: ids.map((id) => getGelanggangInfo(id).shortName).join(' & '),
      subtitle: 'Mengajar di 2 Gelanggang · Salak Tinggi & Bangi',
    }
  }
  const info = getGelanggangInfo(ids[0])
  return {
    title: info.name,
    subtitle: info.location,
  }
}
