'use client'

import { ConfigProvider, App } from 'antd'
import ptBR from 'antd/locale/pt_BR'
import catgramaTheme from '@/lib/antd-theme'

/**
 * Provider do Ant Design com tema Catgrama + locale pt-BR.
 * Deve ser client component (usa hooks do Ant Design internamente).
 */
export default function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider locale={ptBR} theme={catgramaTheme}>
      {/* App expõe useApp() para message/notification/modal estáticos */}
      <App>{children}</App>
    </ConfigProvider>
  )
}
