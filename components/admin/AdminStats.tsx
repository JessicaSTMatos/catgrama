import { Cat, Heart, Home, Stethoscope, Clock, PawPrint } from 'lucide-react'
import type { DashboardStats } from '@/types'

const statCards = [
  { key: 'total', label: 'Total de Gatos', icon: PawPrint, color: 'text-primary-DEFAULT bg-primary-50', border: 'border-primary-200' },
  { key: 'available', label: 'Disponíveis', icon: Heart, color: 'text-green-600 bg-green-50', border: 'border-green-200' },
  { key: 'reserved', label: 'Reservados', icon: Clock, color: 'text-amber-600 bg-amber-50', border: 'border-amber-200' },
  { key: 'adopted', label: 'Adotados', icon: Home, color: 'text-blue-600 bg-blue-50', border: 'border-blue-200' },
  { key: 'inTreatment', label: 'Em Tratamento', icon: Stethoscope, color: 'text-red-600 bg-red-50', border: 'border-red-200' },
  { key: 'filhotes', label: 'Filhotes', icon: Cat, color: 'text-pink-600 bg-pink-50', border: 'border-pink-200' },
]

export default function AdminStats({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {statCards.map((card) => {
        const value = stats[card.key as keyof DashboardStats]
        return (
          <div
            key={card.key}
            className={`bg-white rounded-2xl border ${card.border} p-4 flex flex-col gap-2`}
          >
            <div className={`w-8 h-8 rounded-xl ${card.color} flex items-center justify-center`}>
              <card.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-cat-dark">{value}</div>
              <div className="text-xs text-cat-medium font-medium">{card.label}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
