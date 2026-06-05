import { cn } from '@/lib/utils'
import type { CatStatus, CatCategory } from '@/types'
import { statusColors, categoryLabels, statusLabels } from '@/lib/utils'

interface BadgeProps {
  className?: string
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-gray-100 text-gray-700 border-gray-200',
    primary: 'bg-primary-50 text-primary-600 border-primary-200',
    success: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-amber-100 text-amber-700 border-amber-200',
    danger: 'bg-red-100 text-red-700 border-red-200',
    info: 'bg-blue-100 text-blue-700 border-blue-200',
    purple: 'bg-purple-100 text-purple-700 border-purple-200',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: CatStatus }) {
  const colorMap: Record<CatStatus, BadgeProps['variant']> = {
    available: 'success',
    reserved: 'warning',
    adopted: 'info',
    in_treatment: 'danger',
    shelter: 'purple',
    anjo: 'default',
  }

  return (
    <Badge variant={colorMap[status]}>
      {status === 'available' && '● '}
      {statusLabels[status]}
    </Badge>
  )
}

export function CategoryBadge({ category }: { category: CatCategory }) {
  const colorMap: Record<CatCategory, BadgeProps['variant']> = {
    filhotes: 'danger',
    adultos: 'info',
    casos_especiais: 'purple',
    fiv_felv: 'warning',
    em_tratamento: 'danger',
    adotados: 'success',
    estrelinhas: 'default',
  }

  return (
    <Badge variant={colorMap[category]}>
      {categoryLabels[category]}
    </Badge>
  )
}
