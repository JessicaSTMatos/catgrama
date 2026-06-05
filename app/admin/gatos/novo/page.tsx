import { PlusCircle } from 'lucide-react'
import CatForm from '@/components/admin/CatForm'

export default function NovoCatPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-primary-50 rounded-2xl flex items-center justify-center border border-primary-200">
          <PlusCircle className="w-5 h-5 text-primary-DEFAULT" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-cat-dark">Cadastrar Gatinho</h1>
          <p className="text-cat-medium text-sm mt-0.5">Preencha os dados do novo gatinho</p>
        </div>
      </div>
      <CatForm mode="create" />
    </div>
  )
}
