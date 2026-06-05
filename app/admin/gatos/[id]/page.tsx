import { notFound } from 'next/navigation'
import { Pencil } from 'lucide-react'
import CatForm from '@/components/admin/CatForm'
import { INITIAL_CATS } from '@/lib/data'

export default function EditCatPage({ params }: { params: { id: string } }) {
  const cat = INITIAL_CATS.find((c) => c.id === params.id)
  if (!cat) notFound()

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-amber-50 rounded-2xl flex items-center justify-center border border-amber-200">
          <Pencil className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-cat-dark">Editar: {cat.name}</h1>
          <p className="text-cat-medium text-sm mt-0.5">Atualize as informações do gatinho</p>
        </div>
      </div>
      <CatForm mode="edit" initialData={cat} />
    </div>
  )
}
