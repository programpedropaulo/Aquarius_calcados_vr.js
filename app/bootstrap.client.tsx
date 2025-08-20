'use client'
import { useEffect } from 'react'

export default function BootstrapClient(): null {
  useEffect(() => {
    // Tipos não importam aqui; o bundle do Bootstrap é JS puro
    // @ts-expect-error módulo sem declarações de tipo
    import('bootstrap/dist/js/bootstrap.bundle.min.js')
  }, [])
  return null
}
