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
