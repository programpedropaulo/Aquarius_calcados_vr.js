// app/layout.tsx
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './globals.css'
import BootstrapClient from './bootstrap.client'

export const metadata = {
  title: 'Aquarius Calçados',
  description: 'E-commerce'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <BootstrapClient />
        {children}
      </body>
    </html>
  )
}
