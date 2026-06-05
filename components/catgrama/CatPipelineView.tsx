'use client'

import Link from 'next/link'
import { PawPrint } from 'lucide-react'
import type { Cat } from '@/types'
import { INITIAL_CATS } from '@/lib/data'

/* ── emoji por cor ─────────────────────────────────────────────── */
function getCatEmoji(cat: Cat): string {
  const c = cat.color.toLowerCase()
  if (c.includes('pret') || c.includes('negr')) return '🐈‍⬛'
  if (c.includes('cinza') || c.includes('gray') || c.includes('grey')) return '🐈'
  return '🐱'
}

/* ── 3 atributos visíveis no card ──────────────────────────────── */
function getAttrs(cat: Cat): string[] {
  const attrs: string[] = []
  if (cat.category === 'filhotes') attrs.push('Filhote')
  else attrs.push(cat.ageText)
  attrs.push(cat.sex === 'female' ? 'Fêmea' : 'Macho')
  if (cat.vaccinated && cat.castrated) attrs.push('Vacinado · Castrado')
  else if (cat.vaccinated) attrs.push('Vacinado')
  else if (cat.castrated) attrs.push('Castrado')
  else attrs.push(cat.temperament.split(',')[0].trim())
  return attrs.slice(0, 3)
}

/* ── Card individual ───────────────────────────────────────────── */
function PipelineCard({ cat, highlight }: { cat: Cat; highlight?: boolean }) {
  return (
    <Link href={`/catgrama/${cat.slug}`} className="block">
      <div className={`
        bg-white rounded-2xl p-3 flex flex-col items-center gap-2 text-center
        border transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5
        ${highlight
          ? 'border-primary-400 shadow-[0_0_0_1px_#B6D900]'
          : 'border-beige-border shadow-card'}
      `}>
        <span className="text-3xl leading-none">{getCatEmoji(cat)}</span>
        <h3 className="font-display font-bold text-[13px] text-cat-dark leading-tight">
          {cat.name}
        </h3>
        <ul className="w-full space-y-0.5 text-left">
          {getAttrs(cat).map((attr, i) => (
            <li key={i} className="flex items-center gap-1.5 text-[11px] text-cat-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
              {attr}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  )
}

/* ── Colunas de status ─────────────────────────────────────────── */
const COLUMNS = [
  {
    label: 'Chegando',
    icon: '🐾',
    accent: 'text-orange-600',
    filter: (c: Cat) => c.status === 'in_treatment',
  },
  {
    label: 'Adaptação',
    icon: '🐾',
    accent: 'text-amber-600',
    filter: (c: Cat) => c.status === 'reserved',
  },
  {
    label: 'Disponíveis',
    icon: '🐾',
    accent: 'text-emerald-600',
    filter: (c: Cat) => c.status === 'available',
  },
  {
    label: 'Adotados',
    icon: '🐾',
    accent: 'text-sky-600',
    filter: (c: Cat) => c.status === 'adopted',
  },
]

/* ── Componente principal ──────────────────────────────────────── */
export default function CatPipelineView() {
  return (
    <div className="rounded-3xl bg-beige-soft border border-beige-border p-6 mb-8">
      {/* Título */}
      <div className="text-center mb-6">
        <h2 className="font-display font-bold text-xl text-cat-dark">
          Catgrama do Balaio 🐾
        </h2>
        <p className="text-xs text-cat-light mt-0.5">(Visão por status)</p>
      </div>

      {/* Colunas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {COLUMNS.map(col => {
          const cats = INITIAL_CATS.filter(col.filter)
          return (
            <div key={col.label}>
              {/* Cabeçalho */}
              <div className={`flex items-center gap-1.5 mb-3 ${col.accent}`}>
                <PawPrint className="w-3.5 h-3.5" />
                <span className="font-bold text-[13px]">{col.label}</span>
                <span className="ml-auto text-[11px] text-cat-faint font-medium">
                  {cats.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-2">
                {cats.length === 0 ? (
                  <p className="text-[11px] text-cat-faint italic text-center py-6">
                    Nenhum gatinho aqui ainda 🐾
                  </p>
                ) : (
                  cats.map((cat, i) => (
                    <PipelineCard
                      key={cat.id}
                      cat={cat}
                      highlight={col.label === 'Disponíveis' && i === 0}
                    />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
