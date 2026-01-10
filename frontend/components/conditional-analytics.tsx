"use client"

import { useEffect, useState } from "react"

/**
 * Componente que solo renderiza Vercel Analytics cuando está en producción en Vercel
 * Evita errores 404 en desarrollo local/Docker
 */
export function ConditionalAnalytics() {
  const [Analytics, setAnalytics] = useState<React.ComponentType | null>(null)

  useEffect(() => {
    // Solo cargar Analytics si estamos en Vercel
    // Verificar tanto variables de entorno como hostname
    const isVercel = 
      process.env.NEXT_PUBLIC_VERCEL_ENV !== undefined ||
      (typeof window !== 'undefined' && window.location.hostname.includes('vercel.app'))

    // Si no estamos en Vercel, no cargar Analytics
    if (!isVercel) {
      return
    }

    // Cargar dinámicamente Analytics solo cuando sea necesario
    import("@vercel/analytics/next")
      .then((module) => {
        setAnalytics(() => module.Analytics)
      })
      .catch(() => {
        // Si falla al cargar, simplemente no mostrar Analytics
        // No mostrar error en consola para evitar ruido
      })
  }, [])

  // Si Analytics no está cargado, no renderizar nada
  if (!Analytics) {
    return null
  }

  return <Analytics />
}
