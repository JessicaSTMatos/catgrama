import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { CatCategory, CatStatus, FivFelv, Sex } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const categoryLabels: Record<CatCategory, string> = {
  filhotes: 'Filhotes',
  adultos: 'Adultos',
  casos_especiais: 'Casos Especiais',
  fiv_felv: 'FIV/FeLV',
  em_tratamento: 'Em Tratamento',
  adotados: 'Adotados',
  estrelinhas: 'Estrelinhas',
}

export const categoryEmojis: Record<CatCategory, string> = {
  filhotes: '🐣',
  adultos: '🐱',
  casos_especiais: '💜',
  fiv_felv: '🩺',
  em_tratamento: '🏥',
  adotados: '🏠',
  estrelinhas: '⭐',
}

export const statusLabels: Record<CatStatus, string> = {
  available: 'Disponível',
  reserved: 'Reservado',
  adopted: 'Adotado',
  in_treatment: 'Em Tratamento',
  shelter: 'Mora no Abrigo',
  anjo: 'Estrelinha',
}

export const sexLabels: Record<Sex, string> = {
  male: '♂ Macho',
  female: '♀ Fêmea',
}

export const fivFelvLabels: Record<FivFelv, string> = {
  negative: 'FIV/FeLV Negativo',
  positive: 'FIV/FeLV Positivo',
  not_tested: 'Não testado',
}

export const statusColors: Record<CatStatus, string> = {
  available: 'bg-green-100 text-green-700 border-green-200',
  reserved: 'bg-amber-100 text-amber-700 border-amber-200',
  adopted: 'bg-blue-100 text-blue-700 border-blue-200',
  in_treatment: 'bg-orange-100 text-orange-700 border-orange-200',
  shelter: 'bg-purple-100 text-purple-700 border-purple-200',
  anjo: 'bg-neutral-200 text-neutral-700 border-neutral-300',
}

export const catGradients = [
  'from-lime-200 via-green-100 to-emerald-200',
  'from-orange-200 via-amber-100 to-yellow-200',
  'from-pink-200 via-rose-100 to-red-200',
  'from-blue-200 via-sky-100 to-cyan-200',
  'from-purple-200 via-violet-100 to-indigo-200',
  'from-teal-200 via-emerald-100 to-green-200',
  'from-yellow-200 via-amber-100 to-orange-200',
  'from-rose-200 via-pink-100 to-fuchsia-200',
]

export function getCatGradient(id: string): string {
  const sum = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return catGradients[sum % catGradients.length]
}

export function buildWhatsAppUrl(catName: string, phone?: string): string {
  const number = phone || process.env.NEXT_PUBLIC_WHATSAPP || '5511999999999'
  const message = encodeURIComponent(
    `Olá! Tenho interesse em adotar o gatinho *${catName}* 🐾\nVi ele no Catgrama do Abrigo Balaio de Gato!`
  )
  return `https://wa.me/${number}?text=${message}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim()
}
