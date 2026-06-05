'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MessageCircle, ArrowRight, CheckCircle2, Calendar } from 'lucide-react'
import type { Cat } from '@/types'
import CatImage from '@/components/ui/CatImage'
import { StatusBadge } from '@/components/ui/Badge'
import { buildWhatsAppUrl, fivFelvLabels, sexLabels } from '@/lib/utils'

interface CatCardProps {
  cat: Cat
  index?: number
}

function InfoRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-start gap-2 text-sm text-cat-dark">
      <span className="text-primary-500 mt-0.5 shrink-0">{icon}</span>
      <span>{text}</span>
    </li>
  )
}

export default function CatCard({ cat, index = 0 }: CatCardProps) {
  const whatsappUrl = buildWhatsAppUrl(cat.name)
  const isAvailable = cat.status === 'available'

  const birthInfo = cat.birthDateApprox
    ? new Date(cat.birthDateApprox).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    : cat.ageText

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
    >
      {/* ── Card wrapper ── */}
      <div className="instagram-card shadow-card cat-card overflow-hidden">

        {/* ── Top: name + status ── */}
        <div className="px-5 pt-4 pb-3 border-b border-beige-300">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-cat-dark tracking-wide leading-none">
              {cat.name.toUpperCase()}
            </h3>
            <StatusBadge status={cat.status} />
          </div>
          <p className="text-xs text-cat-medium font-medium mt-1">
            {sexLabels[cat.sex]} • {cat.ageText}
          </p>
        </div>

        {/* ── Middle: info list + photo ── */}
        <div className="flex gap-4 px-5 py-4">
          {/* Bullet list */}
          <ul className="flex-1 flex flex-col gap-2 min-w-0">
            <InfoRow
              icon={<Calendar className="w-3.5 h-3.5" />}
              text={`Nascimento: ${birthInfo}`}
            />
            <InfoRow
              icon={<span className="text-xs">🐾</span>}
              text={cat.temperament}
            />
            <InfoRow
              icon={<span className="text-xs">🩺</span>}
              text={`FIV/FeLV: ${fivFelvLabels[cat.fivFelv].replace('FIV/FeLV ', '')}`}
            />
            {cat.vaccinated && (
              <InfoRow
                icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                text="Vacinado(a)"
              />
            )}
            {cat.castrated && (
              <InfoRow
                icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                text="Castrado(a)"
              />
            )}
          </ul>

          {/* Photo */}
          <div className="shrink-0 w-28 h-28 sm:w-32 sm:h-32">
            <CatImage
              photos={cat.photos}
              name={cat.name}
              id={cat.id}
              className="w-full h-full rounded-2xl border-2 border-beige-300"
            />
          </div>
        </div>

        {/* ── Story snippet ── */}
        {cat.story && (
          <div className="px-5 pb-3">
            <p className="text-sm text-cat-medium leading-relaxed line-clamp-2">
              • {cat.story}
            </p>
          </div>
        )}

        {/* ── Logo watermark area ── */}
        <div className="px-5 pb-3 flex justify-center">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-cat-light tracking-wider uppercase">
            <span className="text-base">🐾</span>
            Abrigo Balaio de Gato
          </div>
        </div>

        {/* ── CTA buttons ── */}
        <div className="px-5 pb-5 flex gap-2">
          {isAvailable && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-primary-400 hover:bg-primary-500 text-white text-sm font-bold py-2.5 rounded-xl shadow-primary transition-all duration-200 active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              Tenho interesse
            </a>
          )}
          <Link href={`/catgrama/${cat.slug}`} className={isAvailable ? '' : 'flex-1'}>
            <button
              className={`
                flex items-center justify-center gap-1.5 text-sm font-bold py-2.5 rounded-xl border-2 transition-all duration-200 active:scale-95
                border-primary-400 text-primary-600 hover:bg-primary-50
                ${isAvailable ? 'px-4' : 'w-full px-4'}
              `}
            >
              Ver perfil <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
