export default function LoadingPaw({ text = 'Carregando...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="paw-loading flex gap-1 text-2xl">
        <span>🐾</span>
        <span>🐾</span>
        <span>🐾</span>
        <span>🐾</span>
      </div>
      <p className="text-cat-medium font-medium animate-pulse">{text}</p>
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-beige-100 flex flex-col items-center justify-center z-50">
      <div className="flex flex-col items-center gap-6">
        <div className="text-6xl font-display font-bold text-primary-DEFAULT">
          Catgrama
        </div>
        <div className="paw-loading flex gap-2 text-3xl">
          <span>🐾</span>
          <span>🐾</span>
          <span>🐾</span>
        </div>
        <p className="text-cat-medium text-sm animate-pulse">Carregando com amor...</p>
      </div>
    </div>
  )
}
