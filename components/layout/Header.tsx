'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Heart, PawPrint } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/',        label: 'Início'      },
  { href: '/catgrama',label: 'Catgrama'    },
  { href: '/#sobre',  label: 'Sobre'       },
  { href: '/#ajudar', label: 'Como Ajudar' },
]

export default function Header() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname              = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white shadow-card border-b border-beige-300'
          : 'bg-white/95 backdrop-blur-sm border-b border-beige-200'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-primary-400 rounded-xl flex items-center justify-center shadow-primary group-hover:scale-110 transition-transform">
              <PawPrint className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold text-cat-dark">Catgrama</span>
              <span className="text-[9px] font-semibold text-cat-light tracking-wider uppercase hidden sm:block">
                Balaio de Gato
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
                  pathname === link.href
                    ? 'bg-primary-100 text-primary-600 font-bold'
                    : 'text-cat-medium hover:text-cat-dark hover:bg-beige-200'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/catgrama"
              className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-primary hover:shadow-primary-lg transition-all duration-200 active:scale-95"
            >
              <Heart className="w-4 h-4" />
              Adote Agora
            </Link>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-xl hover:bg-beige-200 transition-colors"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-beige-200 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-semibold transition-colors',
                    pathname === link.href
                      ? 'bg-primary-100 text-primary-600 font-bold'
                      : 'text-cat-medium hover:bg-beige-200'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/catgrama"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 bg-primary-400 text-white px-5 py-3 rounded-2xl text-sm font-bold shadow-primary"
              >
                <Heart className="w-4 h-4" /> Adote um Gatinho
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
