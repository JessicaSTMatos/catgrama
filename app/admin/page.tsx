import Link from 'next/link'
import { PlusCircle, Cat, Heart, TrendingUp } from 'lucide-react'
import AdminStats from '@/components/admin/AdminStats'
import { StatusBadge, CategoryBadge } from '@/components/ui/Badge'
import { INITIAL_CATS } from '@/lib/data'
import type { DashboardStats } from '@/types'
import Button from '@/components/ui/Button'

function computeStats(cats: typeof INITIAL_CATS): DashboardStats {
  return {
    total: cats.length,
    available: cats.filter((c) => c.status === 'available').length,
    reserved: cats.filter((c) => c.status === 'reserved').length,
    adopted: cats.filter((c) => c.status === 'adopted').length,
    inTreatment: cats.filter((c) => c.status === 'in_treatment').length,
    filhotes: cats.filter((c) => c.category === 'filhotes').length,
    adultos: cats.filter((c) => c.category === 'adultos').length,
    fivFelv: cats.filter((c) => c.fivFelv === 'positive').length,
    anjos: cats.filter((c) => c.status === 'anjo' || c.category === 'estrelinhas').length,
  }
}

export default function AdminDashboard() {
  const cats = INITIAL_CATS
  const stats = computeStats(cats)
  const recent = [...cats].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)

  return (
    <div className="flex flex-col gap-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-cat-dark">Dashboard</h1>
          <p className="text-cat-medium mt-1">Visão geral do Abrigo Balaio de Gato</p>
        </div>
        <Link href="/admin/gatos/novo">
          <Button>
            <PlusCircle className="w-4 h-4" />
            Novo Gatinho
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-sm font-bold text-cat-medium uppercase tracking-wide mb-3">Estatísticas</h2>
        <AdminStats stats={stats} />
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-sm font-bold text-cat-medium uppercase tracking-wide mb-3">Ações Rápidas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { href: '/admin/gatos/novo', icon: PlusCircle, label: 'Cadastrar Gatinho', desc: 'Adicionar novo gatinho ao catgrama', color: 'text-primary-DEFAULT bg-primary-50 border-primary-200' },
            { href: '/admin/gatos', icon: Cat, label: 'Gerenciar Gatos', desc: 'Editar, mover ou excluir gatinhos', color: 'text-blue-600 bg-blue-50 border-blue-200' },
            { href: '/catgrama', icon: Heart, label: 'Ver Catgrama', desc: 'Como os visitantes veem o site', color: 'text-rose-500 bg-rose-50 border-rose-200' },
          ].map((action) => (
            <Link key={action.href} href={action.href} target={action.href.startsWith('/catgrama') ? '_blank' : undefined}>
              <div className={`p-5 rounded-2xl border ${action.color} hover:shadow-card transition-shadow`}>
                <action.icon className={`w-6 h-6 mb-2`} />
                <p className="font-bold text-cat-dark text-sm">{action.label}</p>
                <p className="text-cat-medium text-xs mt-0.5">{action.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent cats */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-cat-medium uppercase tracking-wide">Gatinhos Recentes</h2>
          <Link href="/admin/gatos" className="text-sm text-primary-DEFAULT font-bold hover:underline">
            Ver todos →
          </Link>
        </div>
        <div className="bg-white rounded-2xl border border-beige-200 overflow-hidden shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-beige-50 border-b border-beige-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide">Nome</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide hidden sm:table-cell">Categoria</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide">Status</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-cat-medium uppercase tracking-wide">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-100">
              {recent.map((cat) => (
                <tr key={cat.id} className="hover:bg-beige-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-bold text-cat-dark">{cat.name}</div>
                    <div className="text-xs text-cat-light">{cat.ageText}</div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <CategoryBadge category={cat.category} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={cat.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/gatos/${cat.id}`}
                      className="text-xs font-bold text-primary-DEFAULT hover:underline"
                    >
                      Editar
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
