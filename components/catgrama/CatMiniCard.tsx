'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import CatImage from '@/components/ui/CatImage'
import { buildWhatsAppUrl } from '@/lib/utils'
import type { Cat } from '@/types'

/* ── status config ──────────────────────────────────────────── */
const STATUS_CFG: Record<Cat['status'], { dot: string; label: string }> = {
  available:    { dot: 'bg-emerald-400', label: 'Disponível'  },
  reserved:     { dot: 'bg-amber-400',   label: 'Reservado'   },
  adopted:      { dot: 'bg-sky-400',     label: 'Adotado'     },
  in_treatment: { dot: 'bg-orange-400',  label: 'Tratamento'  },
  shelter:      { dot: 'bg-violet-400',  label: 'No abrigo'   },
  anjo:         { dot: 'bg-slate-400',   label: 'Estrelinha'  },
}

export default function CatMiniCard({ cat }: { cat: Cat }) {
  const wa          = buildWhatsAppUrl(cat.name)
  const isAvailable = cat.status === 'available'
  const isAnjo      = cat.status === 'anjo' || cat.category === 'estrelinhas'
  const cfg         = STATUS_CFG[cat.status]

  return (
    <div className={`
      group flex flex-col overflow-hidden rounded-2xl bg-white
      shadow-card hover:shadow-card-hover transition-all duration-300
      ${isAnjo ? 'opacity-90 grayscale-[0.25]' : ''}
    `}>

      {/* ── Foto ── */}
      <Link href={`/catgrama/${cat.slug}`} className="relative block overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <CatImage
          photos={cat.photos}
          name={cat.name}
          id={cat.id}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Status badge flutuante */}
        <div className="absolute top-2 left-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-sm text-cat-dark shadow-sm">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
            {cfg.label}
          </span>
        </div>

        {/* Ícone de anjo */}
        {isAnjo && (
          <div className="absolute top-2 right-2 w-5 h-5 bg-gray-800/80 rounded-full flex items-center justify-center text-[10px]">
            ⭐
          </div>
        )}

        {/* Overlay suave no hover */}
        <div className="absolute inset-0 bg-primary-400/0 group-hover:bg-primary-400/6 transition-colors duration-300" />
      </Link>

      {/* ── Informações ── */}
      <div className="flex flex-col gap-2.5 p-3">

        {/* Nome e idade */}
        <div>
          <Link href={`/catgrama/${cat.slug}`}>
            <h3 className="font-display font-bold text-[14px] leading-tight text-cat-dark group-hover:text-primary-dark transition-colors line-clamp-1">
              {cat.name}
            </h3>
          </Link>
          <p className="text-[11px] text-cat-light mt-0.5 leading-none">
            {cat.ageText} · {cat.sex === 'female' ? '♀ Fêmea' : '♂ Macho'}
          </p>
        </div>

        {/* Tags de saúde */}
        {(cat.vaccinated || cat.castrated || cat.fivFelv === 'positive') && (
          <div className="flex flex-wrap gap-1">
            {cat.vaccinated && (
              <span className="px-1.5 py-[2px] rounded-md bg-primary-muted text-[9px] font-semibold text-primary-dark">
                Vacinado
              </span>
            )}
            {cat.castrated && (
              <span className="px-1.5 py-[2px] rounded-md bg-primary-muted text-[9px] font-semibold text-primary-dark">
                Castrado
              </span>
            )}
            {cat.fivFelv === 'positive' && (
              <span className="px-1.5 py-[2px] rounded-md bg-orange-50 text-[9px] font-semibold text-orange-600">
                FIV/FeLV+
              </span>
            )}
          </div>
        )}

        {/* CTAs */}
        <div className="flex gap-1.5">
          <Link
            href={`/catgrama/${cat.slug}`}
            className="flex-1 text-center py-2 rounded-xl border border-beige-border text-[11px] font-semibold text-cat-medium hover:border-primary-400 hover:text-cat-dark transition-all duration-200"
          >
            Conhecer
          </Link>
          {isAvailable && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-primary-400 hover:bg-primary-dark text-[11px] font-bold text-white transition-colors duration-200 shadow-primary"
            >
              <MessageCircle className="w-3 h-3 shrink-0" />
              Adotar
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
