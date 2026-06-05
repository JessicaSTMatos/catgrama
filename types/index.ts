export type Sex = 'male' | 'female'

export type CatStatus =
  | 'available'     // disponível para adoção
  | 'reserved'      // reservado
  | 'adopted'       // adotado
  | 'in_treatment'  // em tratamento/quarentena
  | 'shelter'       // mora no abrigo (mascote)
  | 'anjo'          // partiu — in memoriam ⭐

export type CatCategory =
  | 'filhotes'
  | 'adultos'
  | 'casos_especiais'
  | 'fiv_felv'
  | 'em_tratamento'
  | 'adotados'
  | 'estrelinhas'   // ⭐ in memoriam

export type FivFelv = 'negative' | 'positive' | 'not_tested'

export interface Cat {
  id: string
  name: string
  slug: string
  isMascot?: boolean
  photos: string[]
  sex: Sex
  ageText: string
  birthDateApprox?: string
  color: string
  temperament: string
  castrated: boolean
  vaccinated: boolean
  fivFelv: FivFelv
  status: CatStatus
  category: CatCategory
  story?: string
  observations?: string
  createdAt: string
  updatedAt: string
}

export interface DashboardStats {
  total: number
  available: number
  reserved: number
  adopted: number
  inTreatment: number
  filhotes: number
  adultos: number
  fivFelv: number
  anjos: number
}

export interface AdminUser {
  email: string
}

/** Filtros do modo lista do Catgrama */
export interface CatFilters {
  search: string
  category: 'all' | CatCategory
  sex: 'all' | Sex
  status: 'all' | CatStatus
  fivFelv: 'all' | FivFelv
}
