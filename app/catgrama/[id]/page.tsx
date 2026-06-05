import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, ArrowLeft, CheckCircle2, Calendar, Palette, Stethoscope } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CatImage from '@/components/ui/CatImage'
import { StatusBadge, CategoryBadge } from '@/components/ui/Badge'
import { INITIAL_CATS } from '@/lib/data'
import { buildWhatsAppUrl, sexLabels, fivFelvLabels } from '@/lib/utils'
import type { Cat } from '@/types'

export async function generateStaticParams() {
  return INITIAL_CATS.map((cat) => ({ id: cat.slug }))
}

export default function CatDetailPage({ params }: { params: { id: string } }) {
  const cat: Cat | undefined = INITIAL_CATS.find((c) => c.slug === params.id)
  if (!cat) notFound()

  const whatsappUrl = buildWhatsAppUrl(cat.name)
  const isAvailable = cat.status === 'available'

  const relatedCats = INITIAL_CATS.filter(
    (c) => c.id !== cat.id && c.category === cat.category && c.status === 'available'
  ).slice(0, 3)

  const birthInfo = cat.birthDateApprox
    ? new Date(cat.birthDateApprox).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    : cat.ageText

  const infoItems = [
    { icon: Calendar,    label: 'Nascimento', value: birthInfo           },
    { icon: Stethoscope, label: 'Sexo',       value: sexLabels[cat.sex]  },
    { icon: Palette,     label: 'Pelagem',    value: cat.color           },
    { icon: Stethoscope, label: 'FIV/FeLV',   value: fivFelvLabels[cat.fivFelv] },
  ]

  return (
    <>
      <Header />
      <main className="pt-20 pb-16 min-h-screen paw-bg" style={{ background: '#FFF8E8' }}>

        {/* Green top bar */}
        <div className="h-1.5 bg-primary-400" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Back link */}
          <Link
            href="/catgrama"
            className="inline-flex items-center gap-2 text-cat-medium hover:text-primary-500 transition-colors mb-8 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Catgrama
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* ── Photo ── */}
            <div className="flex flex-col gap-4">
              <div className="relative rounded-4xl overflow-hidden shadow-card-hover border-2 border-beige-300">
                <CatImage
                  photos={cat.photos}
                  name={cat.name}
                  id={cat.id}
                  className="w-full h-[400px] sm:h-[480px]"
                  priority
                />
                {/* Green accent bar overlay */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary-400" />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <CategoryBadge category={cat.category} />
                  <StatusBadge status={cat.status} />
                </div>
                {cat.isMascot && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary-400 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-primary">
                      👑 Mascote
                    </span>
                  </div>
                )}
              </div>

              {/* Extra photos */}
              {cat.photos.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {cat.photos.slice(1, 5).map((photo, i) => (
                    <div key={i} className="relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden border-2 border-beige-300">
                      <CatImage photos={[photo]} name={cat.name} id={`${cat.id}-${i}`} className="w-full h-full" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── Info ── */}
            <div className="flex flex-col gap-5">

              {/* Name */}
              <div>
                <h1 className="font-display text-5xl sm:text-6xl font-bold text-cat-dark leading-none">
                  {cat.name.toUpperCase()}
                </h1>
                <p className="text-cat-medium text-lg mt-2 font-medium">{cat.temperament}</p>
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-3">
                {infoItems.map((item) => (
                  <div key={item.label} className="bg-white rounded-2xl p-4 border-2 border-beige-300 shadow-card">
                    <div className="flex items-center gap-2 mb-1">
                      <item.icon className="w-3.5 h-3.5 text-primary-500" />
                      <span className="text-[10px] font-bold text-cat-light uppercase tracking-wider">{item.label}</span>
                    </div>
                    <p className="text-sm font-bold text-cat-dark">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Health badges */}
              <div className="flex flex-wrap gap-2">
                {cat.castrated && (
                  <span className="inline-flex items-center gap-1.5 text-sm bg-primary-50 text-primary-700 border-2 border-primary-300 px-3 py-1.5 rounded-full font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Castrado(a)
                  </span>
                )}
                {cat.vaccinated && (
                  <span className="inline-flex items-center gap-1.5 text-sm bg-blue-50 text-blue-700 border-2 border-blue-200 px-3 py-1.5 rounded-full font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Vacinado(a)
                  </span>
                )}
                {cat.fivFelv === 'positive' && (
                  <span className="inline-flex items-center gap-1.5 text-sm bg-orange-50 text-orange-700 border-2 border-orange-200 px-3 py-1.5 rounded-full font-bold">
                    🩺 FIV/FeLV Positivo
                  </span>
                )}
              </div>

              {/* Story */}
              {cat.story && (
                <div className="bg-white rounded-3xl border-2 border-beige-300 p-5 shadow-card">
                  <h3 className="font-bold text-cat-dark mb-3 flex items-center gap-2">
                    <span className="text-lg">✨</span> A história de {cat.name}
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-cat-medium text-sm leading-relaxed">
                      <span className="text-primary-500 mt-0.5 shrink-0">•</span>
                      {cat.story}
                    </li>
                    {cat.observations && (
                      <li className="flex items-start gap-2 text-cat-medium text-sm leading-relaxed">
                        <span className="text-primary-500 mt-0.5 shrink-0">•</span>
                        {cat.observations}
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Shelter logo watermark */}
              <div className="flex items-center justify-center gap-2 py-1">
                <span className="text-xl">🐾</span>
                <span className="text-xs font-bold text-cat-light tracking-widest uppercase">
                  Abrigo Balaio de Gato
                </span>
                <span className="text-xl">🐾</span>
              </div>

              {/* CTA */}
              {isAvailable && (
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <button className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fbd5a] text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all active:scale-95 text-base">
                      <MessageCircle className="w-5 h-5" />
                      Tenho interesse em adotar {cat.name}!
                    </button>
                  </a>
                </div>
              )}

              {!isAvailable && cat.status !== 'shelter' && (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-4 text-sm text-gray-600 font-medium">
                  {cat.status === 'adopted'      && '🏠 Este gatinho já encontrou um lar! Veja outros disponíveis.'}
                  {cat.status === 'reserved'     && '⏳ Este gatinho está reservado. Veja outros disponíveis!'}
                  {cat.status === 'in_treatment' && '🏥 Este gatinho está em tratamento. Em breve estará disponível!'}
                </div>
              )}

              <Link href="/catgrama">
                <button className="w-full border-2 border-primary-400 text-primary-600 font-bold py-3 rounded-2xl hover:bg-primary-50 transition-all text-sm">
                  ← Ver outros gatinhos
                </button>
              </Link>
            </div>
          </div>

          {/* Related cats */}
          {relatedCats.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl font-bold text-cat-dark mb-6 flex items-center gap-2">
                <span className="text-primary-400">🐾</span>
                Outros gatinhos disponíveis
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {relatedCats.map((related) => (
                  <Link key={related.id} href={`/catgrama/${related.slug}`} className="group">
                    <div className="bg-white rounded-3xl border-2 border-beige-300 shadow-card overflow-hidden cat-card">
                      <div className="h-1.5 bg-primary-400" />
                      <CatImage photos={related.photos} name={related.name} id={related.id} className="w-full h-40" />
                      <div className="p-4">
                        <h3 className="font-display text-lg font-bold text-cat-dark group-hover:text-primary-500 transition-colors">
                          {related.name}
                        </h3>
                        <p className="text-cat-medium text-sm">{related.ageText} · {related.color}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
