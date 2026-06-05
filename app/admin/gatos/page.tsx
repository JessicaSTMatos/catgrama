'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PlusCircle, Search, Pencil, Trash2, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import { StatusBadge, CategoryBadge } from '@/components/ui/Badge'
import { INITIAL_CATS } from '@/lib/data'
import { sexLabels } from '@/lib/utils'
import type { Cat } from '@/types'

export default function AdminGatosPage() {
  const [cats, setCats] = useState<Cat[]>(INITIAL_CATS)
  const [search, setSearch] = useState('')

  const filtered = cats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  async function handleDelete(cat: Cat) {
    if (!confirm(`Tem certeza que deseja excluir ${cat.name}?`)) return
    const res = await fetch(`/api/gatos/${cat.id}`, { method: 'DELETE' })
    if (res.ok) {
      setCats((prev) => prev.filter((c) => c.id !== cat.id))
      toast.success(`${cat.name} removido com sucesso!`)
    } else {
      toast.error('Erro ao remover gatinho')
    }
  }

  return (
    <div className="flex flex-col gap-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-cat-dark">Gerenciar Gatos</h1>
          <p className="text-cat-medium mt-1">{cats.length} gatinhos cadastrados</p>
        </div>
        <Link href="/admin/gatos/novo">
          <Button>
            <PlusCircle className="w-4 h-4" />
            Novo Gatinho
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cat-light" />
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-input pl-9"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-beige-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-beige-50 border-b border-beige-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide">Nome</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide hidden md:table-cell">Categoria</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide hidden sm:table-cell">Sexo</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-cat-medium uppercase tracking-wide">Status</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-cat-medium uppercase tracking-wide">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-100">
              {filtered.map((cat) => (
                <tr key={cat.id} className="hover:bg-beige-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-bold text-cat-dark flex items-center gap-1.5">
                      {cat.name}
                      {cat.isMascot && <span className="text-amber-400 text-xs">👑</span>}
                    </div>
                    <div className="text-xs text-cat-light">{cat.ageText} · {cat.color}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <CategoryBadge category={cat.category} />
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-cat-medium text-xs font-medium">
                    {sexLabels[cat.sex]}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={cat.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/catgrama/${cat.slug}`}
                        target="_blank"
                        className="p-1.5 text-cat-light hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Ver no site"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/admin/gatos/${cat.id}`}
                        className="p-1.5 text-cat-light hover:text-primary-DEFAULT hover:bg-primary-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(cat)}
                        className="p-1.5 text-cat-light hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-cat-light">
              <span className="text-4xl block mb-2">🐱</span>
              <p>Nenhum gatinho encontrado</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
