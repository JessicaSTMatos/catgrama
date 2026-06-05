'use client'

import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'whatsapp'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95'

    const variants = {
      primary:
        'bg-primary-DEFAULT text-white hover:bg-primary-500 focus:ring-primary-400 shadow-primary hover:shadow-primary-lg',
      secondary:
        'bg-beige-200 text-cat-dark hover:bg-beige-300 focus:ring-beige-300',
      outline:
        'border-2 border-primary-DEFAULT text-primary-DEFAULT hover:bg-primary-50 focus:ring-primary-400',
      ghost:
        'text-cat-medium hover:bg-gray-100 focus:ring-gray-300',
      danger:
        'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400',
      whatsapp:
        'bg-[#25D366] text-white hover:bg-[#1db954] focus:ring-[#25D366] shadow-lg',
    }

    const sizes = {
      sm: 'text-sm px-4 py-2',
      md: 'text-base px-6 py-2.5',
      lg: 'text-lg px-8 py-3.5',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Aguarde...
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
