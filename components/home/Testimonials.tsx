'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/data'

export default function Testimonials() {
  return (
    <section className="section-padding paw-bg bg-beige-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-400 text-white rounded-full px-5 py-1.5 mb-4 shadow-primary">
            <Quote className="w-4 h-4" />
            <span className="text-sm font-bold">Histórias de Amor</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cat-dark">
            Famílias que <span className="text-primary-500">Adotaram</span>
          </h2>
          <p className="text-cat-medium mt-3">
            Histórias reais de adoção que aquecem o coração 💜
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="bg-white rounded-3xl p-6 border-2 border-beige-300 shadow-card relative overflow-hidden"
            >
              {/* Green accent corner */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary-400" />

              <Quote className="w-8 h-8 text-primary-200 mb-3" />
              <p className="text-cat-medium text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-beige-200">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-xl border-2 border-primary-300">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-cat-dark text-sm">{t.name}</p>
                  <p className="text-xs text-cat-light">
                    {t.city} · Adotou: <span className="font-semibold text-primary-600">{t.catName}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
