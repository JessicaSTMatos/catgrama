'use client'

import { motion } from 'framer-motion'
import { Crown, Star } from 'lucide-react'
import CatImage from '@/components/ui/CatImage'
import type { Cat } from '@/types'

export default function BeySection({ bey }: { bey: Cat | null }) {
  if (!bey) return null

  const facts = [
    { emoji: '👑', label: 'Papel',       value: 'Dona do Abrigo' },
    { emoji: '🎂', label: 'Idade',        value: bey.ageText },
    { emoji: '🎨', label: 'Pelagem',      value: bey.color },
    { emoji: '💉', label: 'Saúde',        value: 'Castrada e vacinada' },
  ]

  return (
    <section id="bey" className="section-padding paw-bg" style={{ background: '#FFF8E8' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-400 text-white rounded-full px-5 py-1.5 mb-4 shadow-primary">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-bold">A Estrela do Abrigo</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cat-dark">
            Conheça a <span className="text-primary-500">Bey</span>,
            <br className="hidden sm:block" />
            <span className="text-cat-dark"> a dona do abrigo</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary-400/20 rounded-4xl blur-2xl scale-105" />
              <div className="relative w-[300px] sm:w-[360px] h-[360px] sm:h-[420px] rounded-4xl overflow-hidden shadow-card-hover border-4 border-white">
                <CatImage photos={bey.photos} name={bey.name} id={bey.id} className="w-full h-full" priority />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-4 bg-white rounded-2xl shadow-card px-3 py-2 flex items-center gap-1.5 border-2 border-primary-300"
              >
                <Crown className="w-4 h-4 text-accent-gold" />
                <span className="text-xs font-bold text-cat-dark">Dona do Abrigo</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-3 -left-4 bg-primary-400 rounded-2xl shadow-primary px-3 py-2 flex items-center gap-1.5"
              >
                <span className="text-sm">🐾</span>
                <span className="text-xs font-bold text-white">Mascote Oficial</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            <h3 className="font-display text-3xl font-bold text-cat-dark">
              A história da Bey ✨
            </h3>

            <p className="text-cat-medium leading-relaxed text-base">
              A Bey chegou pequena, com aproximadamente 2 meses, e desde então se tornou a
              verdadeira dona do Balaio de Gato. Hoje ela representa o cuidado, o amor e a
              esperança que o abrigo oferece para cada gatinho resgatado.
            </p>

            {/* Facts grid */}
            <div className="grid grid-cols-2 gap-3">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-white rounded-2xl p-4 border-2 border-beige-300 shadow-card">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{fact.emoji}</span>
                    <span className="text-xs font-bold text-cat-light uppercase tracking-wide">{fact.label}</span>
                  </div>
                  <p className="text-sm font-bold text-cat-dark">{fact.value}</p>
                </div>
              ))}
            </div>

            {/* Temperament */}
            <div className="bg-white rounded-2xl p-4 border-2 border-primary-200 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-bold text-cat-dark">Personalidade</span>
              </div>
              <p className="text-cat-medium text-sm leading-relaxed">{bey.temperament}</p>
            </div>

            <div className="bg-primary-50 border-2 border-primary-300 rounded-2xl p-4 text-sm text-primary-700 font-medium">
              💜 {bey.observations}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
