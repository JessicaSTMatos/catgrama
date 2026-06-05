'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { PawPrint, LayoutDashboard, Cat, LogOut, PlusCircle, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/gatos', label: 'Gerenciar Gatos', icon: Cat },
  { href: '/admin/gatos/novo', label: 'Cadastrar Gato', icon: PlusCircle },
]

export default function AdminNav() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    toast.success('Até logo!')
    router.push('/admin/login')
  }

  return (
    <aside className="w-64 shrink-0 bg-cat-dark text-white min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary-DEFAULT rounded-xl flex items-center justify-center">
            <PawPrint className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-display text-lg font-bold text-primary-DEFAULT">Catgrama</div>
            <div className="text-[10px] text-gray-500 -mt-1">Painel Admin</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {links.map((link) => {
          const active = link.exact ? pathname === link.href : pathname.startsWith(link.href) && !(link.exact && pathname !== link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
                active
                  ? 'bg-primary-DEFAULT text-white shadow-primary'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              )}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800 flex flex-col gap-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
        >
          <Home className="w-4 h-4" />
          Ver Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:bg-red-900/30 hover:text-red-400 transition-all text-left"
        >
          <LogOut className="w-4 h-4" />
          Sair
        </button>
      </div>
    </aside>
  )
}
