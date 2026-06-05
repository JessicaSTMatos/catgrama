'use client'

import Image from 'next/image'
import { useState } from 'react'
import { getCatGradient } from '@/lib/utils'

interface CatImageProps {
  photos: string[]
  name: string
  id: string
  className?: string
  priority?: boolean
}

export default function CatImage({ photos, name, id, className = '', priority = false }: CatImageProps) {
  const [imgError, setImgError] = useState(false)
  const gradient = getCatGradient(id)
  const hasPhoto = photos.length > 0 && !imgError

  if (!hasPhoto) {
    return (
      <div
        className={`bg-gradient-to-br ${gradient} flex flex-col items-center justify-center select-none ${className}`}
        role="img"
        aria-label={`Foto de ${name}`}
      >
        <span className="text-5xl mb-2 drop-shadow-sm">🐱</span>
        <span className="text-xs font-medium text-white/80 bg-black/10 px-2 py-0.5 rounded-full">
          {name}
        </span>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={photos[0]}
        alt={`Foto de ${name}`}
        fill
        className="object-cover"
        priority={priority}
        onError={() => setImgError(true)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  )
}
