'use client'

import { Search, SlidersHorizontal, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import type { CatFilters as Filters } from '@/types'

interface CatFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
  total: number
}

export default function CatFilters({ filters, onChange, total }: CatFiltersProps) {
  const hasActiveFilters = Object.values(filters).some(
    (v) => v && v !== 'all' && v !== ''
  )

  const clearFilters = () => {
    onChange({ search: '', category: 'all', sex: 'all', status: 'all', fivFelv: 'all' })
  }

  return (
    <div className="bg-white rounded-3xl border border-beige-200 shadow-card p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span className="font-bold text-cat-dark text-sm">Filtros</span>
        </div>
        <span className="text-xs text-cat-light font-medium bg-beige-100 px-2 py-0.5 rounded-full">
          {total} gat{total !== 1 ? 'os' : 'o'}
        </span>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cat-light" />
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={filters.search || ''}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="form-input pl-9"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-bold text-cat-medium uppercase tracking-wide mb-1.5">
          Categoria
        </label>
        <select
          value={filters.category || 'all'}
          onChange={(e) => onChange({ ...filters, category: e.target.value as Filters['category'] })}
          className="form-input"
        >
          <option value="all">Todas</option>
          <option value="filhotes">🐣 Filhotes</option>
          <option value="adultos">🐱 Adultos</option>
          <option value="casos_especiais">💜 Casos Especiais</option>
          <option value="fiv_felv">🩺 FIV/FeLV</option>
          <option value="em_tratamento">🏥 Em Tratamento</option>
          <option value="adotados">🏠 Adotados</option>
          <option value="estrelinhas">⭐ Estrelinhas</option>
        </select>
      </div>

      {/* Sex */}
      <div>
        <label className="block text-xs font-bold text-cat-medium uppercase tracking-wide mb-1.5">
          Sexo
        </label>
        <div className="flex gap-2">
          {(['all', 'female', 'male'] as const).map((s) => (
            <button
              key={s}
              onClick={() => onChange({ ...filters, sex: s })}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                filters.sex === s || (!filters.sex && s === 'all')
                  ? 'bg-primary text-white border-primary shadow-primary'
                  : 'bg-white text-cat-medium border-beige-300 hover:border-primary-300'
              }`}
            >
              {s === 'all' ? 'Todos' : s === 'female' ? '♀ Fêmea' : '♂ Macho'}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-xs font-bold text-cat-medium uppercase tracking-wide mb-1.5">
          Status
        </label>
        <select
          value={filters.status || 'all'}
          onChange={(e) => onChange({ ...filters, status: e.target.value as Filters['status'] })}
          className="form-input"
        >
          <option value="all">Todos</option>
          <option value="available">● Disponível</option>
          <option value="reserved">Reservado</option>
          <option value="adopted">Adotado</option>
          <option value="in_treatment">Em Tratamento</option>
          <option value="shelter">Mora no Abrigo</option>
          <option value="anjo">Estrelinha</option>
        </select>
      </div>

      {/* FIV/FeLV */}
      <div>
        <label className="block text-xs font-bold text-cat-medium uppercase tracking-wide mb-1.5">
          FIV / FeLV
        </label>
        <select
          value={filters.fivFelv || 'all'}
          onChange={(e) => onChange({ ...filters, fivFelv: e.target.value as Filters['fivFelv'] })}
          className="form-input"
        >
          <option value="all">Todos</option>
          <option value="negative">Negativo</option>
          <option value="positive">Positivo</option>
          <option value="not_tested">Não testado</option>
        </select>
      </div>

      {/* Clear */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-cat-medium text-xs"
        >
          <X className="w-3.5 h-3.5" />
          Limpar filtros
        </Button>
      )}
    </div>
  )
}
