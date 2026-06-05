'use client'

import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import Button from '@/components/ui/Button'
import type { Cat, CatCategory, CatStatus, FivFelv, Sex } from '@/types'

type FormData = {
  name: string
  slug: string
  sex: Sex
  ageText: string
  birthDateApprox: string
  color: string
  temperament: string
  castrated: boolean
  vaccinated: boolean
  fivFelv: FivFelv
  status: CatStatus
  category: CatCategory
  story: string
  observations: string
  photos: string
  isMascot: boolean
}

interface CatFormProps {
  initialData?: Cat
  mode: 'create' | 'edit'
}

function slugify(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim()
}

export default function CatForm({ initialData, mode }: CatFormProps) {
  const router = useRouter()
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: initialData
      ? {
          ...initialData,
          photos: initialData.photos.join('\n'),
        }
      : {
          sex: 'female',
          fivFelv: 'not_tested',
          status: 'available',
          category: 'adultos',
          castrated: false,
          vaccinated: false,
          isMascot: false,
        },
  })

  const nameValue = watch('name')

  const onSubmit = async (data: FormData) => {
    const payload = {
      ...data,
      slug: slugify(data.name),
      photos: data.photos ? data.photos.split('\n').map((p) => p.trim()).filter(Boolean) : [],
    }

    const url = mode === 'create' ? '/api/gatos' : `/api/gatos/${initialData!.id}`
    const method = mode === 'create' ? 'POST' : 'PUT'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      toast.success(mode === 'create' ? 'Gatinho cadastrado! 🐾' : 'Gatinho atualizado! 🐾')
      router.push('/admin/gatos')
      router.refresh()
    } else {
      const err = await res.json()
      toast.error(err.error || 'Erro ao salvar gatinho')
    }
  }

  const inputClass = 'form-input'
  const labelClass = 'block text-sm font-semibold text-cat-dark mb-1.5'
  const sectionClass = 'bg-white rounded-2xl border border-beige-200 p-6 flex flex-col gap-4'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {/* Dados básicos */}
      <div className={sectionClass}>
        <h3 className="font-bold text-cat-dark border-b border-beige-200 pb-3">Dados Básicos</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Nome *</label>
            <input className={inputClass} {...register('name', { required: 'Nome é obrigatório' })} placeholder="Ex: Mimi" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Sexo *</label>
            <select className={inputClass} {...register('sex', { required: true })}>
              <option value="female">♀ Fêmea</option>
              <option value="male">♂ Macho</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Idade (texto) *</label>
            <input className={inputClass} {...register('ageText', { required: 'Idade é obrigatória' })} placeholder="Ex: 3 meses, 2 anos" />
            {errors.ageText && <p className="text-red-500 text-xs mt-1">{errors.ageText.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Data de Nascimento (aprox.)</label>
            <input type="date" className={inputClass} {...register('birthDateApprox')} />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Cor / Pelagem *</label>
            <input className={inputClass} {...register('color', { required: 'Cor é obrigatória' })} placeholder="Ex: Tricolor, Laranja tabby" />
            {errors.color && <p className="text-red-500 text-xs mt-1">{errors.color.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Temperamento *</label>
            <input className={inputClass} {...register('temperament', { required: true })} placeholder="Ex: Carinhoso, brincalhão e curioso" />
          </div>
        </div>
      </div>

      {/* Saúde */}
      <div className={sectionClass}>
        <h3 className="font-bold text-cat-dark border-b border-beige-200 pb-3">Saúde e Cuidados</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>FIV / FeLV</label>
            <select className={inputClass} {...register('fivFelv')}>
              <option value="negative">Negativo</option>
              <option value="positive">Positivo</option>
              <option value="not_tested">Não testado</option>
            </select>
          </div>

          <div className="flex flex-col gap-3 justify-center pt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register('castrated')} className="w-4 h-4 accent-primary-DEFAULT rounded" />
              <span className="text-sm font-semibold text-cat-dark">Castrado(a)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register('vaccinated')} className="w-4 h-4 accent-primary-DEFAULT rounded" />
              <span className="text-sm font-semibold text-cat-dark">Vacinado(a)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register('isMascot')} className="w-4 h-4 accent-primary-DEFAULT rounded" />
              <span className="text-sm font-semibold text-cat-dark">É mascote</span>
            </label>
          </div>
        </div>
      </div>

      {/* Status e Categoria */}
      <div className={sectionClass}>
        <h3 className="font-bold text-cat-dark border-b border-beige-200 pb-3">Classificação</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Status *</label>
            <select className={inputClass} {...register('status', { required: true })}>
              <option value="available">● Disponível</option>
              <option value="reserved">Reservado</option>
              <option value="adopted">Adotado</option>
              <option value="in_treatment">Em Tratamento</option>
              <option value="shelter">Mora no Abrigo</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Categoria *</label>
            <select className={inputClass} {...register('category', { required: true })}>
              <option value="filhotes">🐣 Filhotes</option>
              <option value="adultos">🐱 Adultos</option>
              <option value="casos_especiais">💜 Casos Especiais</option>
              <option value="fiv_felv">🩺 FIV/FeLV</option>
              <option value="em_tratamento">🏥 Em Tratamento</option>
              <option value="adotados">🏠 Adotados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Fotos */}
      <div className={sectionClass}>
        <h3 className="font-bold text-cat-dark border-b border-beige-200 pb-3">Fotos</h3>
        <div>
          <label className={labelClass}>URLs das fotos (uma por linha)</label>
          <textarea
            className={`${inputClass} h-28 resize-none`}
            {...register('photos')}
            placeholder="https://exemplo.com/foto1.jpg&#10;https://exemplo.com/foto2.jpg"
          />
          <p className="text-xs text-cat-light mt-1">A primeira foto será a principal. Deixe vazio para usar imagem padrão.</p>
        </div>
      </div>

      {/* História */}
      <div className={sectionClass}>
        <h3 className="font-bold text-cat-dark border-b border-beige-200 pb-3">História e Observações</h3>

        <div>
          <label className={labelClass}>História do Gatinho</label>
          <textarea
            className={`${inputClass} h-28 resize-none`}
            {...register('story')}
            placeholder="Como o gatinho chegou ao abrigo, sua história de resgate..."
          />
        </div>

        <div>
          <label className={labelClass}>Observações</label>
          <textarea
            className={`${inputClass} h-20 resize-none`}
            {...register('observations')}
            placeholder="Cuidados especiais, compatibilidade com outros animais..."
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <Button type="button" variant="secondary" onClick={() => router.back()}>
          Cancelar
        </Button>
        <Button type="submit" loading={isSubmitting}>
          {mode === 'create' ? '+ Cadastrar Gatinho' : 'Salvar Alterações'}
        </Button>
      </div>
    </form>
  )
}
