'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { PawPrint, ChevronDown, ChevronUp, Settings, Gift, ExternalLink } from 'lucide-react'
import CatMiniCard from '@/components/catgrama/CatMiniCard'
import CatPipelineView from '@/components/catgrama/CatPipelineView'
import { INITIAL_CATS } from '@/lib/data'
import type { Cat, CatCategory, CatStatus, Sex } from '@/types'

/* ─── Tipos ───────────────────────────────────────────────────── */
interface CatFilter {
  category?: CatCategory
  sex?: Sex
  status?: CatStatus
}
interface SexGroup   { label: string; emoji: string; filter: CatFilter }
interface SubSection { label: string; emoji: string; sub?: SexGroup[]; filter?: CatFilter }
interface CategoryDef {
  id: string; label: string; emoji: string; desc: string
  dot: string; accent: string; sections: SubSection[]
}

/* ─── Estrutura do organograma ────────────────────────────────── */
const CATEGORIES: CategoryDef[] = [
  {
    id: 'adocoes', label: 'Adoções', emoji: '🏠',
    desc: 'Disponíveis para adoção',
    dot: 'bg-primary-400', accent: 'text-primary-dark',
    sections: [
      { label: 'Filhotes', emoji: '🐣', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'filhotes', sex: 'male',   status: 'available' } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'filhotes', sex: 'female', status: 'available' } },
      ]},
      { label: 'Adultos', emoji: '🐱', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'adultos',  sex: 'male',   status: 'available' } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'adultos',  sex: 'female', status: 'available' } },
      ]},
      { label: 'Especiais', emoji: '💜', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'casos_especiais', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'casos_especiais', sex: 'female' } },
      ]},
    ],
  },
  {
    id: 'apadrinhamento', label: 'Apadrinhamento', emoji: '💛',
    desc: 'Precisam de padrinhos',
    dot: 'bg-amber-400', accent: 'text-amber-700',
    sections: [
      { label: 'Ariscos', emoji: '😼', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'casos_especiais', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'casos_especiais', sex: 'female' } },
      ]},
      { label: 'Cuidados Especiais', emoji: '🩹', filter: { category: 'em_tratamento' } },
      { label: 'FIV / FeLV', emoji: '🩺', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'fiv_felv', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'fiv_felv', sex: 'female' } },
      ]},
    ],
  },
  {
    id: 'quarentena', label: 'Quarentena', emoji: '🏥',
    desc: 'Em adaptação e tratamento',
    dot: 'bg-orange-400', accent: 'text-orange-700',
    sections: [
      { label: 'Chegadas', emoji: '🔄', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'em_tratamento', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'em_tratamento', sex: 'female' } },
      ]},
    ],
  },
  {
    id: 'galeria', label: 'Galeria dos Adotados', emoji: '📸',
    desc: 'Já encontraram seu lar',
    dot: 'bg-sky-400', accent: 'text-sky-700',
    sections: [
      { label: 'Adotados', emoji: '🎉', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'adotados', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'adotados', sex: 'female' } },
      ]},
    ],
  },
  {
    id: 'terapia', label: 'Terapia de Gatinhos', emoji: '🫶',
    desc: 'Residentes do abrigo',
    dot: 'bg-violet-400', accent: 'text-violet-700',
    sections: [
      { label: 'Residentes', emoji: '🏡', sub: [
        { label: 'Macho', emoji: '♂', filter: { status: 'shelter', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { status: 'shelter', sex: 'female' } },
      ]},
    ],
  },
  {
    id: 'estrelinhas', label: 'Estrelinha', emoji: '⭐',
    desc: 'Sempre em nossos corações',
    dot: 'bg-slate-400', accent: 'text-slate-600',
    sections: [
      { label: 'Em Memória', emoji: '🕊️', sub: [
        { label: 'Macho', emoji: '♂', filter: { category: 'estrelinhas', sex: 'male'   } },
        { label: 'Fêmea', emoji: '♀', filter: { category: 'estrelinhas', sex: 'female' } },
      ]},
    ],
  },
]

/* ─── Helpers ─────────────────────────────────────────────────── */
const MAX_VISIBLE = 3

function getCats(f: CatFilter): Cat[] {
  return INITIAL_CATS.filter(c => {
    if (f.category && c.category !== f.category) return false
    if (f.sex      && c.sex      !== f.sex)      return false
    if (f.status   && c.status   !== f.status)   return false
    return true
  })
}

function countCategory(id: string): number {
  return INITIAL_CATS.filter(c => {
    if (id === 'adocoes')       return ['filhotes','adultos','casos_especiais'].includes(c.category) && c.status === 'available'
    if (id === 'apadrinhamento') return c.category === 'casos_especiais' || c.category === 'fiv_felv' || c.category === 'em_tratamento'
    if (id === 'quarentena')    return c.category === 'em_tratamento'
    if (id === 'galeria')       return c.category === 'adotados'
    if (id === 'terapia')       return c.status   === 'shelter'
    if (id === 'estrelinhas')   return c.category === 'estrelinhas' || c.status === 'anjo'
    return false
  }).length
}

/* ─── CatRow com "Ver mais" ───────────────────────────────────── */
function CatRow({ cats }: { cats: Cat[]; isAnjo?: boolean }) {
  const [expanded, setExpanded] = useState(false)

  if (cats.length === 0) {
    return (
      <p className="text-[11px] text-cat-faint italic py-3 text-center">
        Nenhum gatinho aqui ainda 🐾
      </p>
    )
  }

  const visible = expanded ? cats : cats.slice(0, MAX_VISIBLE)
  const hidden  = cats.length - MAX_VISIBLE

  return (
    <div className="flex flex-col gap-2">
      {visible.map(cat => (
        <div key={cat.id} className="cat-card">
          <CatMiniCard cat={cat} />
        </div>
      ))}

      {cats.length > MAX_VISIBLE && (
        <button
          onClick={() => setExpanded(v => !v)}
          className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-[11px] font-semibold text-cat-light hover:text-primary-dark hover:bg-primary-muted/40 transition-all duration-200"
        >
          {expanded
            ? <><ChevronUp className="w-3 h-3" /> Ver menos</>
            : <><ChevronDown className="w-3 h-3" /> Ver mais ({hidden})</>
          }
        </button>
      )}
    </div>
  )
}

/* ─── SexBlock ────────────────────────────────────────────────── */
function SexBlock({ group, isAnjo }: { group: SexGroup; isAnjo?: boolean }) {
  const cats = getCats(group.filter)
  return (
    <div>
      <p className="text-[10px] font-bold text-cat-faint uppercase tracking-wider mb-1.5 flex items-center gap-1">
        {group.emoji} {group.label}
        <span className="ml-1 text-[9px] font-semibold bg-beige-soft border border-beige-border px-1.5 py-px rounded-full text-cat-light">
          {cats.length}
        </span>
      </p>
      <CatRow cats={cats} isAnjo={isAnjo} />
    </div>
  )
}

/* ─── SectionBlock ────────────────────────────────────────────── */
function SectionBlock({ section, isAnjo }: { section: SubSection; isAnjo?: boolean }) {
  const [open, setOpen] = useState(true)
  const hasSub  = !!section.sub
  const total   = hasSub
    ? section.sub!.reduce((n, g) => n + getCats(g.filter).length, 0)
    : getCats(section.filter!).length

  return (
    <div>
      {/* Sub-section header: plain, minimal */}
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 w-full mb-2 group"
      >
        <span className="text-sm">{section.emoji}</span>
        <span className="text-[12px] font-bold text-cat-medium flex-1 text-left group-hover:text-cat-dark transition-colors">
          {section.label}
        </span>
        <span className="text-[10px] text-cat-faint font-medium">{total}</span>
        <ChevronDown className={`w-3 h-3 text-cat-faint transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 pl-1.5 border-l border-beige-border">
              {hasSub
                ? section.sub!.map(g => (
                    <SexBlock key={g.label} group={g} isAnjo={isAnjo} />
                  ))
                : <CatRow cats={getCats(section.filter!)} isAnjo={isAnjo} />
              }
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── CategoryColumn ──────────────────────────────────────────── */
function CategoryColumn({ def }: { def: CategoryDef }) {
  const [open, setOpen] = useState(true)
  const total   = countCategory(def.id)
  const isAnjo  = def.id === 'estrelinhas'
  const isAnjoStyle = isAnjo ? 'opacity-85' : ''

  return (
    <div className={`flex flex-col min-w-[210px] max-w-[260px] flex-1 ${isAnjoStyle}`}>
      {/* Cabeçalho da coluna: só dot + texto, sem caixa pesada */}
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 mb-3 group w-full"
      >
        <span className={`w-2 h-2 rounded-full shrink-0 ${def.dot}`} />
        <span className="font-display font-bold text-[13px] text-cat-dark flex-1 text-left group-hover:text-primary-dark transition-colors">
          {def.emoji} {def.label}
        </span>
        <span className="text-[11px] text-cat-faint font-medium">{total}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-cat-faint transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* Divisor muito fino */}
      <div className="h-px bg-beige-border mb-4" />

      {/* Seções */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-5">
              {def.sections.map(section => (
                <SectionBlock key={section.label} section={section} isAnjo={isAnjo} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── Bey card pequeno + doações ──────────────────────────────── */
function BeyHero({ bey }: { bey: Cat | null }) {
  const donationLinks = [
    { label: 'Lista Amazon', icon: '📦', href: process.env.NEXT_PUBLIC_AMAZON_WISHLIST || '#' },
    { label: 'Loja de Pets', icon: '🐾', href: process.env.NEXT_PUBLIC_LOJA_PETS_URL  || '#' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex justify-center items-start gap-4 mb-8"
    >
      {/* Card da Bey */}
      <Link href={`/catgrama/${bey?.slug ?? 'bey'}`} className="block w-44">
        <div className="bg-white rounded-2xl p-3 flex flex-col items-center gap-2 text-center border border-beige-border shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200">
          <span className="text-4xl leading-none">🐱</span>
          <h3 className="font-display font-bold text-[13px] text-cat-dark leading-tight">
            {bey?.name ?? 'Bey'} 👑
          </h3>
          <ul className="w-full space-y-0.5 text-left">
            <li className="flex items-center gap-1.5 text-[11px] text-cat-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
              {bey?.ageText ?? '3 anos'}
            </li>
            <li className="flex items-center gap-1.5 text-[11px] text-cat-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
              Fêmea
            </li>
            <li className="flex items-center gap-1.5 text-[11px] text-cat-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
              🏠 Mascote
            </li>
          </ul>
        </div>
      </Link>

      {/* Links de doação */}
      <div className="w-fit bg-beige-soft rounded-2xl border border-beige-border p-3 flex flex-col gap-2">
        <p className="text-[11px] font-bold text-primary-dark uppercase tracking-widest flex items-center gap-1.5">
          <Gift className="w-3.5 h-3.5" />
          Apoie o Abrigo
        </p>
        <div className="flex flex-wrap gap-2">
          {donationLinks.map(l => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-xl border border-beige-border shadow-card hover:border-primary-400 hover:shadow-card-hover transition-all duration-200 group"
            >
              <span className="text-sm">{l.icon}</span>
              <span className="text-[11px] font-semibold text-cat-dark group-hover:text-primary-dark transition-colors whitespace-nowrap">
                {l.label}
              </span>
              <ExternalLink className="w-3 h-3 text-cat-faint" />
            </a>
          ))}
          {process.env.NEXT_PUBLIC_PIX_KEY && (
            <div className="p-2.5 bg-primary-muted/50 rounded-xl border border-primary-soft">
              <p className="text-[10px] font-bold text-primary-dark uppercase tracking-wide mb-0.5">Chave PIX</p>
              <p className="text-[11px] text-cat-dark font-mono break-all">{process.env.NEXT_PUBLIC_PIX_KEY}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Card de Doações ─────────────────────────────────────────── */
function DoacoesColumn() {
  return (
    <div className="flex flex-col min-w-[180px] max-w-[210px] flex-1">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full shrink-0 bg-amber-400" />
        <span className="font-display font-bold text-[13px] text-cat-dark">🎁 Doações</span>
      </div>
      <div className="h-px bg-beige-border mb-4" />

      <div className="flex flex-col gap-2">
        <p className="text-[11px] text-cat-light leading-snug">
          Apoie o abrigo pelos links abaixo:
        </p>
        {[
          { label: 'Lista Amazon', icon: '📦', href: process.env.NEXT_PUBLIC_AMAZON_WISHLIST || '#' },
          { label: 'Loja de Pets', icon: '🐾', href: process.env.NEXT_PUBLIC_LOJA_PETS_URL  || '#' },
        ].map(l => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 bg-white rounded-2xl border border-beige-border shadow-card hover:border-primary-400 hover:shadow-card-hover transition-all duration-200 group"
          >
            <span className="text-xl">{l.icon}</span>
            <span className="flex-1 text-[12px] font-semibold text-cat-dark group-hover:text-primary-dark transition-colors">{l.label}</span>
            <ExternalLink className="w-3 h-3 text-cat-faint" />
          </a>
        ))}

        {/* PIX */}
        {process.env.NEXT_PUBLIC_PIX_KEY && (
          <div className="mt-1 p-3 bg-primary-muted/50 rounded-2xl border border-primary-soft">
            <p className="text-[10px] font-bold text-primary-dark uppercase tracking-wide mb-1">Chave PIX</p>
            <p className="text-[11px] text-cat-dark font-mono break-all">{process.env.NEXT_PUBLIC_PIX_KEY}</p>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Página ──────────────────────────────────────────────────── */
export default function CatgramaPage() {
  const bey = INITIAL_CATS.find(c => c.isMascot) ?? null

  return (
    <div className="min-h-screen">

      {/* ── Header minimalista ── */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-beige-border">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 flex items-center justify-between h-14">

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-primary-400 rounded-lg flex items-center justify-center shadow-primary">
              <PawPrint className="w-4 h-4 text-white" />
            </div>
            <div className="leading-none">
              <span className="font-display font-bold text-[15px] text-cat-dark">Catgrama</span>
              <span className="text-[9px] text-cat-faint font-medium ml-1.5 hidden sm:inline tracking-widest uppercase">
                Balaio de Gato
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="p-1.5 text-cat-faint hover:text-cat-medium rounded-lg hover:bg-beige-soft transition-colors"
              title="Painel Admin"
            >
              <Settings className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Conteúdo ── */}
      <main className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-8 pb-16">

        {/* Bey Hero */}
        <BeyHero bey={bey} />

        {/* Visão por status — pipeline Chegando → Adotados */}
        <CatPipelineView />

        {/* Divider com label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-beige-border" />
          <span className="text-[10px] font-bold text-cat-faint uppercase tracking-[0.2em]">
            Organograma completo
          </span>
          <div className="flex-1 h-px bg-beige-border" />
        </div>

        {/* Colunas do organograma — leves como Notion */}
        <div className="flex gap-6 sm:gap-8 overflow-x-auto pb-4">
          {CATEGORIES.map((def, i) => (
            <motion.div
              key={def.id}
              className="flex-1 min-w-[210px]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <CategoryColumn def={def} />
            </motion.div>
          ))}

          {/* Doações */}
          <motion.div
            className="flex-1 min-w-[180px] max-w-[220px]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <DoacoesColumn />
          </motion.div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-beige-border bg-white/60 py-4">
        <p className="text-center text-[11px] text-cat-faint flex items-center justify-center gap-2">
          <PawPrint className="w-3 h-3 text-primary-400" />
          Abrigo Balaio de Gato · Todo gatinho merece amor
          <PawPrint className="w-3 h-3 text-primary-400" />
        </p>
      </footer>
    </div>
  )
}
