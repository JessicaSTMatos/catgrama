'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Heart, Home, Stethoscope, Users } from 'lucide-react'

const STATS = [
  { icon: Heart,        value: 312, label: 'Gatos Resgatados',    suffix: '+', iconColor: 'text-red-500',         bg: 'bg-red-50',        border: 'border-red-200'   },
  { icon: Home,         value: 247, label: 'Adoções Realizadas',  suffix: '+', iconColor: 'text-primary-500',     bg: 'bg-primary-50',    border: 'border-primary-300' },
  { icon: Stethoscope,  value: 8,   label: 'Em Tratamento',       suffix: '',  iconColor: 'text-accent-blue',     bg: 'bg-blue-50',       border: 'border-blue-200'  },
  { icon: Users,        value: 35,  label: 'Voluntários',         suffix: '+', iconColor: 'text-purple-500',      bg: 'bg-purple-50',     border: 'border-purple-200'},
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const steps = 50
    const inc   = target / steps
    let cur     = 0
    const t     = setInterval(() => {
      cur += inc
      if (cur >= target) { setCount(target); clearInterval(t) }
      else { setCount(Math.floor(cur)) }
    }, 1600 / steps)
    return () => clearInterval(t)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  return (
    <section className="py-14 bg-white border-y-2 border-beige-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className={`flex flex-col items-center text-center p-6 rounded-3xl border-2 ${s.border} ${s.bg} shadow-card`}
            >
              <div className={`w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-3 shadow-card`}>
                <s.icon className={`w-6 h-6 ${s.iconColor}`} />
              </div>
              <div className={`font-display text-4xl font-bold ${s.iconColor}`}>
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-cat-medium text-sm font-semibold mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
