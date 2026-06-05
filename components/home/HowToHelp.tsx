'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { HandHeart } from 'lucide-react'

const WAYS = [
  {
    emoji: '🏠',
    title: 'Adotar',
    description: 'Dê um lar permanente e cheio de amor para um gatinho. A adoção transforma vidas — a dele e a sua!',
    cta: 'Ver Gatinhos',
    href: '/catgrama',
    border: 'border-primary-400',
    bg: 'bg-primary-50',
    badge: 'bg-primary-400 text-white',
    external: false,
  },
  {
    emoji: '💛',
    title: 'Padrinhar',
    description: 'Não pode adotar mas quer ajudar? Seja padrinho ou madrinha e contribua com os cuidados do gatinho.',
    cta: 'Ser Padrinho',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '5511999999999'}?text=Quero+ser+padrinho+de+um+gatinho+🐾`,
    border: 'border-amber-400',
    bg: 'bg-amber-50',
    badge: 'bg-amber-400 text-white',
    external: true,
  },
  {
    emoji: '🤝',
    title: 'Voluntariar',
    description: 'Dedique seu tempo para cuidar dos gatinhos, ajudar no abrigo, transportar ou divulgar.',
    cta: 'Ser Voluntário',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '5511999999999'}?text=Quero+ser+voluntário+do+Balaio+de+Gato+🐾`,
    border: 'border-accent-blue',
    bg: 'bg-blue-50',
    badge: 'bg-blue-500 text-white',
    external: true,
  },
  {
    emoji: '🎁',
    title: 'Doar',
    description: 'Ração, areia, medicamentos ou doação financeira. Cada contribuição faz uma enorme diferença!',
    cta: 'Fazer Doação',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '5511999999999'}?text=Quero+fazer+uma+doação+para+o+Balaio+de+Gato+🐾`,
    border: 'border-purple-400',
    bg: 'bg-purple-50',
    badge: 'bg-purple-500 text-white',
    external: true,
  },
]

export default function HowToHelp() {
  return (
    <section id="ajudar" className="section-padding paw-bg bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-400 text-white rounded-full px-5 py-1.5 mb-4 shadow-primary">
            <HandHeart className="w-4 h-4" />
            <span className="text-sm font-bold">Faça a Diferença</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cat-dark">
            Como <span className="text-primary-500">Ajudar</span>
          </h2>
          <p className="text-cat-medium mt-3 text-lg max-w-2xl mx-auto">
            Existem muitas formas de contribuir com o Balaio de Gato. Cada gesto conta!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WAYS.map((way, i) => (
            <motion.div
              key={way.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className={`rounded-3xl border-2 ${way.border} ${way.bg} p-6 flex flex-col gap-4 cat-card shadow-card`}
            >
              <div className={`w-14 h-14 ${way.badge} rounded-2xl flex items-center justify-center text-2xl shadow-md`}>
                {way.emoji}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-cat-dark mb-1">{way.title}</h3>
                <p className="text-cat-medium text-sm leading-relaxed">{way.description}</p>
              </div>
              {way.external ? (
                <a
                  href={way.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-primary-600 hover:text-primary-500 transition-colors"
                >
                  {way.cta} →
                </a>
              ) : (
                <Link
                  href={way.href}
                  className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-primary-600 hover:text-primary-500 transition-colors"
                >
                  {way.cta} →
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
