'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Star, Clock } from 'lucide-react'

const VALUES = [
  { icon: Heart,  title: 'Amor e Cuidado',       desc: 'Cada gatinho recebe atenção individualizada, carinho e os cuidados médicos necessários.',                   color: 'text-red-500',     bg: 'bg-red-50',      border: 'border-red-200'     },
  { icon: Shield, title: 'Saúde em Primeiro Lugar', desc: 'Todos passam por triagem veterinária, vacinação e, quando possível, castração antes da adoção.',         color: 'text-accent-blue', bg: 'bg-blue-50',     border: 'border-blue-200'    },
  { icon: Star,   title: 'Adoção Responsável',    desc: 'Fazemos um processo cuidadoso para garantir que cada adoção seja a combinação perfeita.',                   color: 'text-amber-500',   bg: 'bg-amber-50',    border: 'border-amber-200'   },
  { icon: Clock,  title: 'Suporte Pós-Adoção',    desc: 'Continuamos disponíveis para tirar dúvidas e apoiar os adotantes mesmo após a adoção realizada.',          color: 'text-primary-500', bg: 'bg-primary-50',  border: 'border-primary-300' },
]

export default function AboutSection() {
  return (
    <section id="sobre" className="section-padding paw-bg bg-beige-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-400 text-white rounded-full px-5 py-1.5 mb-5 shadow-primary">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-bold">Quem Somos</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cat-dark mb-6">
              Sobre o{' '}
              <span className="text-primary-500">Balaio de Gato</span>
            </h2>
            <div className="space-y-4 text-cat-medium leading-relaxed">
              <p>
                O Abrigo Balaio de Gato nasceu do amor por esses felinos incríveis. Há mais de
                6 anos resgatamos, cuidamos e encontramos lares para gatos em situação de
                vulnerabilidade.
              </p>
              <p>
                Nossa missão é simples:{' '}
                <strong className="text-cat-dark">nenhum gatinho fica para trás.</strong>{' '}
                Trabalhamos incansavelmente para oferecer saúde, amor e dignidade a cada animal
                que chega ao abrigo.
              </p>
              <p>
                Com uma equipe dedicada de voluntários apaixonados, realizamos resgates,
                tratamentos veterinários e processos de adoção cuidadosos — garantindo que cada
                gatinho vá para o lar certo.
              </p>
            </div>

            {/* Accent bar */}
            <div className="mt-8 flex items-center gap-3">
              <div className="h-1 w-12 bg-primary-400 rounded-full" />
              <div className="h-1 w-6  bg-primary-300 rounded-full" />
              <div className="h-1 w-3  bg-primary-200 rounded-full" />
            </div>
          </motion.div>

          {/* Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`bg-white rounded-3xl p-5 border-2 ${v.border} shadow-card`}
              >
                <div className={`w-10 h-10 rounded-2xl ${v.bg} flex items-center justify-center mb-3 border ${v.border}`}>
                  <v.icon className={`w-5 h-5 ${v.color}`} />
                </div>
                <h3 className="font-bold text-cat-dark mb-1">{v.title}</h3>
                <p className="text-cat-medium text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
