'use client'

import { cn, categoryLabels, categoryEmojis } from '@/lib/utils'
import type { CatCategory } from '@/types'

interface CategoryNavProps {
  active: CatCategory | 'all'
  onChange: (cat: CatCategory | 'all') => void
  counts: Record<string, number>
}

const categories: Array<{ value: CatCategory | 'all'; label: string; emoji: string }> = [
  { value: 'all', label: 'Todos', emoji: '🐾' },
  { value: 'filhotes', label: 'Filhotes', emoji: '🐣' },
  { value: 'adultos', label: 'Adultos', emoji: '🐱' },
  { value: 'casos_especiais', label: 'Especiais', emoji: '💜' },
  { value: 'fiv_felv', label: 'FIV/FeLV', emoji: '🩺' },
  { value: 'em_tratamento', label: 'Tratamento', emoji: '🏥' },
  { value: 'adotados', label: 'Adotados', emoji: '🏠' },
]

export default function CategoryNav({ active, onChange, counts }: CategoryNavProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => {
        const count = cat.value === 'all'
          ? Object.values(counts).reduce((a, b) => a + b, 0)
          : (counts[cat.value] || 0)

        return (
          <button
            key={cat.value}
            onClick={() => onChange(cat.value)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all border',
              active === cat.value
                ? 'bg-primary-DEFAULT text-white border-primary-DEFAULT shadow-primary'
                : 'bg-white text-cat-medium border-beige-300 hover:border-primary-300 hover:text-primary-DEFAULT'
            )}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
            {count > 0 && (
              <span
                className={cn(
                  'text-xs px-1.5 py-0.5 rounded-full font-bold min-w-[20px] text-center',
                  active === cat.value
                    ? 'bg-white/30 text-white'
                    : 'bg-beige-200 text-cat-medium'
                )}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
