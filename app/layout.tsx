import type { Metadata } from 'next'
import { Nunito, Plus_Jakarta_Sans } from 'next/font/google'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Toaster } from 'react-hot-toast'
import AntdProvider from '@/components/providers/AntdProvider'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Catgrama | Abrigo Balaio de Gato',
  description:
    'Conheça os gatinhos do Abrigo Balaio de Gato e ajude a encontrar um lar cheio de amor para cada um. Adote, padrinhe ou seja voluntário!',
  keywords: ['adoção de gatos', 'abrigo felino', 'balaio de gato', 'catgrama'],
  openGraph: {
    title: 'Catgrama | Abrigo Balaio de Gato',
    description: 'Todo gatinho merece um lar cheio de amor 🐾',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        {/*
          AntdRegistry: garante que os estilos do Ant Design são injetados
          corretamente no SSR do Next.js App Router.
        */}
        <AntdRegistry>
          <AntdProvider>
            {children}
          </AntdProvider>
        </AntdRegistry>

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: '14px',
              fontFamily: 'var(--font-nunito)',
              fontSize: '14px',
              background: '#FFFFFF',
              color: '#1E1E1E',
              boxShadow: '0 6px 28px rgba(0,0,0,0.10)',
              border: '1px solid #EAE0CA',
            },
            success: { iconTheme: { primary: '#B6D900', secondary: '#fff' } },
            error:   { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
          }}
        />
      </body>
    </html>
  )
}
