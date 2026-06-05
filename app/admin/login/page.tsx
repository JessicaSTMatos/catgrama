'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PawPrint, Eye, EyeOff, LogIn } from 'lucide-react'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

export default function AdminLoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        toast.success('Bem-vinda ao painel! 🐾')
        router.push('/admin')
      } else {
        toast.error(data.error || 'Credenciais inválidas')
      }
    } catch {
      toast.error('Erro de conexão')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-100 to-primary-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-4xl shadow-card-hover border border-beige-200 w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-primary-DEFAULT rounded-3xl items-center justify-center shadow-primary mb-4">
            <PawPrint className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-cat-dark">Catgrama</h1>
          <p className="text-cat-medium mt-1">Painel Administrativo</p>
          <p className="text-xs text-cat-light mt-1">Abrigo Balaio de Gato</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-cat-dark mb-1.5">E-mail</label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@balaio.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="form-input"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-cat-dark mb-1.5">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="form-input pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-cat-light hover:text-cat-medium transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" loading={loading} size="lg" className="mt-2">
            <LogIn className="w-5 h-5" />
            Entrar
          </Button>
        </form>

        <div className="mt-6 p-4 bg-beige-100 rounded-2xl border border-beige-200">
          <p className="text-xs text-cat-medium text-center font-medium">
            Demo: <span className="font-bold">admin@balaio.com</span> / <span className="font-bold">catgrama2024</span>
          </p>
        </div>
      </div>
    </div>
  )
}
