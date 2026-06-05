'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, ChevronDown, PawPrint } from 'lucide-react'
import CatImage from '@/components/ui/CatImage'
import type { Cat } from '@/types'

const PAWS = [
  { top: '12%', left: '4%',  delay: 0,   size: 'text-3xl', rotate: '-20deg' },
  { top: '72%', left: '3%',  delay: 0.5, size: 'text-2xl', rotate: '15deg'  },
  { top: '18%', right: '4%', delay: 0.9, size: 'text-4xl', rotate: '22deg'  },
  { top: '68%', right: '5%', delay: 0.3, size: 'text-2xl', rotate: '-12deg' },
  { top: '42%', left: '1%',  delay: 1.3, size: 'text-xl',  rotate: '30deg'  },
  { top: '38%', right: '2%', delay: 0.7, size: 'text-xl',  rotate: '-25deg' },
]

export default function Hero({ bey }: { bey: Cat | null }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden paw-bg bg-white">
      {/* Green top stripe (marca visual do abrigo) */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-primary-400" />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-beige-100 to-primary-50 -z-10" />

      {/* Decorative blobs */}
      <div className="absolute top-1/3 -right-20 w-72 h-72 bg-primary-400/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-60 h-60 bg-accent-blue/10 rounded-full blur-3xl -z-10" />

      {/* Floating paws */}
      {PAWS.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute ${p.size} select-none pointer-events-none text-primary-400`}
          style={{ top: p.top, left: p.left, right: p.right, opacity: 0.15, rotate: p.rotate }}
          animate={{ y: [0, -12, 0], rotate: [`${p.rotate}`, `calc(${p.rotate} + 12deg)`, `${p.rotate}`] }}
          transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        >
          🐾
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Text ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col gap-6"
          >
            {/* Brand pill */}
            <div className="inline-flex items-center gap-2 bg-primary-400 text-white rounded-full px-4 py-1.5 w-fit shadow-primary">
              <PawPrint className="w-4 h-4" />
              <span className="text-sm font-bold">Abrigo Balaio de Gato</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-cat-dark leading-tight">
              Cat<span className="text-primary-400">grama</span>
            </h1>

            <p className="text-xl sm:text-2xl text-cat-medium font-semibold leading-snug">
              Todo gatinho merece um lar
              <br />
              cheio de <span className="text-primary-500 font-bold">amor</span> 🐾
            </p>

            <p className="text-cat-medium leading-relaxed max-w-lg">
              Conheça os gatinhos do Abrigo Balaio de Gato e encontre seu companheiro perfeito.
              Cada adoção transforma duas vidas — a do gatinho e a sua!
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/catgrama">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white font-bold px-8 py-3.5 rounded-2xl shadow-primary hover:shadow-primary-lg transition-all text-base"
                >
                  <Heart className="w-5 h-5" />
                  Conheça os Gatinhos
                </motion.button>
              </Link>
              <Link href="/#sobre">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 border-2 border-primary-400 text-primary-600 font-bold px-8 py-3.5 rounded-2xl hover:bg-primary-50 transition-all text-base"
                >
                  Sobre o Abrigo
                </motion.button>
              </Link>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { num: '312+', label: 'Resgatados',  color: 'text-primary-500' },
                { num: '247+', label: 'Adotados',    color: 'text-accent-blue' },
                { num: '35+',  label: 'Voluntários', color: 'text-accent-gold' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className={`font-display text-2xl font-bold ${s.color}`}>{s.num}</span>
                  <span className="text-xs text-cat-medium font-semibold">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Bey card ── */}
          <motion.div
            initial={{ opacity: 0, x: 28, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 bg-primary-400/25 rounded-4xl blur-2xl scale-110" />

              <div className="relative bg-white rounded-4xl shadow-card-hover overflow-hidden w-[320px] sm:w-[380px] border-2 border-primary-200">
                {/* Green accent bar at top */}
                <div className="h-2 bg-primary-400" />

                <div className="relative">
                  <CatImage
                    photos={bey?.photos ?? []}
                    name={bey?.name ?? 'Bey'}
                    id={bey?.id ?? '1'}
                    className="w-full h-72 sm:h-80"
                    priority
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-primary">
                      👑 Dona do Abrigo
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-cat-dark">
                        {bey?.name ?? 'Bey'}
                      </h2>
                      <p className="text-cat-medium text-sm">
                        {bey?.ageText ?? '3 anos'} • {bey?.color ?? 'Tricolor'}
                      </p>
                    </div>
                    <span className="text-2xl animate-float">🐱</span>
                  </div>
                  <p className="text-cat-medium text-sm leading-relaxed line-clamp-2 mb-3">
                    {bey?.temperament ?? 'Carinhosa, curiosa e a verdadeira dona do pedaço!'}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs bg-purple-100 text-purple-700 border border-purple-200 px-2.5 py-1 rounded-full font-bold">
                      🏠 Mora no Abrigo
                    </span>
                    <span className="text-xs bg-primary-100 text-primary-700 border border-primary-300 px-2.5 py-1 rounded-full font-bold">
                      ✓ Vacinada
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating tag */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 -right-3 bg-primary-400 text-white text-xs font-bold px-3 py-1.5 rounded-2xl shadow-primary"
              >
                Ela é a mascote! 🐾
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-cat-light" />
      </motion.div>
    </section>
  )
}
