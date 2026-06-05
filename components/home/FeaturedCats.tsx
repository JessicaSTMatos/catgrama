'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, PawPrint } from 'lucide-react'
import type { Cat } from '@/types'
import CatImage from '@/components/ui/CatImage'
import { StatusBadge } from '@/components/ui/Badge'
import { fivFelvLabels } from '@/lib/utils'
import { CheckCircle2 } from 'lucide-react'

export default function FeaturedCats({ cats }: { cats: Cat[] }) {
  const featured = cats.filter((c) => c.status === 'available').slice(0, 6)

  return (
    <section className="section-padding bg-beige-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-400 text-white rounded-full px-4 py-1.5 mb-3 shadow-primary">
              <PawPrint className="w-4 h-4" />
              <span className="text-sm font-bold">Disponíveis para Adoção</span>
            </div>
            <h2 className="font-display text-4xl font-bold text-cat-dark">Gatinhos em Destaque</h2>
            <p className="text-cat-medium mt-1">Esses amores a quatro patas estão esperando por você!</p>
          </div>
          <Link href="/catgrama">
            <button className="shrink-0 inline-flex items-center gap-2 border-2 border-primary-400 text-primary-600 font-bold px-5 py-2.5 rounded-2xl hover:bg-primary-50 transition-all text-sm">
              Ver todos <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              <Link href={`/catgrama/${cat.slug}`} className="block group">
                {/* Instagram-style mini card */}
                <div className="bg-white rounded-3xl border-2 border-beige-300 shadow-card cat-card overflow-hidden">
                  {/* Green top bar */}
                  <div className="h-1.5 bg-primary-400" />

                  <div className="relative">
                    <CatImage photos={cat.photos} name={cat.name} id={cat.id} className="w-full h-52" />
                    <div className="absolute top-3 right-3">
                      <StatusBadge status={cat.status} />
                    </div>
                    {cat.isMascot && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-primary-400 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-primary">
                          👑 Mascote
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-display text-xl font-bold text-cat-dark group-hover:text-primary-500 transition-colors">
                        {cat.name}
                      </h3>
                      <span className="text-lg">{cat.sex === 'female' ? '♀' : '♂'}</span>
                    </div>
                    <p className="text-cat-medium text-sm mb-2">{cat.ageText} • {cat.color}</p>

                    <ul className="flex flex-col gap-1 mb-3">
                      <li className="text-xs text-cat-medium flex items-center gap-1.5">
                        <span className="text-primary-500">🐾</span> {cat.temperament}
                      </li>
                      <li className="text-xs text-cat-medium flex items-center gap-1.5">
                        <span className="text-primary-500">🩺</span> {fivFelvLabels[cat.fivFelv]}
                      </li>
                    </ul>

                    <div className="flex items-center justify-between pt-2 border-t border-beige-200">
                      <div className="flex gap-1.5 flex-wrap">
                        {cat.castrated && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-primary-50 text-primary-700 border border-primary-300 px-2 py-0.5 rounded-full font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Castrado
                          </span>
                        )}
                        {cat.vaccinated && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Vacinado
                          </span>
                        )}
                      </div>
                      <span className="text-primary-500 text-xs font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Ver mais <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {featured.length === 0 && (
          <div className="text-center py-16 text-cat-light">
            <span className="text-5xl block mb-4">🐱</span>
            <p className="text-lg font-semibold">Nenhum gatinho disponível no momento.</p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/catgrama">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white font-bold px-8 py-3.5 rounded-2xl shadow-primary hover:shadow-primary-lg transition-all text-base"
            >
              <PawPrint className="w-5 h-5" />
              Ver Todos os Gatinhos
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
