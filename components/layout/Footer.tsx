import Link from 'next/link'
import { PawPrint, Heart, MessageCircle, Mail, MapPin } from 'lucide-react'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP || '5511999999999'

  return (
    <footer className="bg-cat-dark text-white">
      {/* Green accent bar on top */}
      <div className="h-1.5 bg-primary-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-primary-400 rounded-xl flex items-center justify-center shadow-primary">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-primary-400">Catgrama</div>
                <div className="text-[9px] text-gray-500 -mt-0.5 uppercase tracking-widest">Balaio de Gato</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Todo gatinho merece um lar cheio de amor. Ajude-nos a fazer a diferença na vida de cada bichinho. 🐾
            </p>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Heart className="w-3.5 h-3.5 text-primary-400" />
              <span>Feito com amor pelos voluntários</span>
            </div>
          </div>

          {/* Catgrama links */}
          <div>
            <h3 className="font-display font-bold text-primary-400 mb-4 text-sm uppercase tracking-wider">
              Catgrama
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/catgrama',                              label: 'Todos os Gatinhos' },
                { href: '/catgrama?categoria=filhotes',           label: '🐣 Filhotes'       },
                { href: '/catgrama?categoria=adultos',            label: '🐱 Adultos'        },
                { href: '/catgrama?categoria=fiv_felv',           label: '🩺 FIV/FeLV'       },
                { href: '/catgrama?categoria=adotados',           label: '🏠 Adotados'       },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Como ajudar */}
          <div>
            <h3 className="font-display font-bold text-primary-400 mb-4 text-sm uppercase tracking-wider">
              Como Ajudar
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/#ajudar', label: '❤️ Adotar'             },
                { href: '/#ajudar', label: '💛 Ser Padrinho/Madrinha' },
                { href: '/#ajudar', label: '🤝 Voluntariar'        },
                { href: '/#ajudar', label: '🎁 Fazer Doação'       },
                { href: '/#sobre',  label: 'Sobre o Abrigo'        },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-display font-bold text-primary-400 mb-4 text-sm uppercase tracking-wider">
              Contato
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 text-sm hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/abrigobalaiodegato"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 text-sm hover:text-pink-400 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-400" />
                  @abrigobalaiodegato
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@abrigobalaiodegato.com.br"
                  className="flex items-center gap-2 text-gray-400 text-sm hover:text-primary-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary-400" />
                  contato@abrigobalaiodegato.com.br
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" />
                <span>São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm text-center">
            © 2024 Abrigo Balaio de Gato · Todos os direitos reservados
          </p>
          <p className="text-gray-600 text-sm flex items-center gap-1.5">
            Desenvolvido com <Heart className="w-3.5 h-3.5 text-primary-400" /> para os gatinhos
          </p>
        </div>
      </div>
    </footer>
  )
}
