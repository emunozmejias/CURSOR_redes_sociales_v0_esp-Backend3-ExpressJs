"use client"

import { useEffect } from "react"

/**
 * Componente para suprimir warnings de preload de fuentes en desarrollo
 * Estos warnings son benignos y no afectan la funcionalidad
 */
export function SuppressFontWarnings() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const originalWarn = console.warn
      console.warn = function (...args: unknown[]) {
        const message = args[0] as string
        // Suprimir warnings específicos de preload de fuentes
        if (
          typeof message === 'string' &&
          message.includes('was preloaded using link preload') &&
          message.includes('woff2')
        ) {
          return // No mostrar este warning
        }
        originalWarn.apply(console, args)
      }

      // Restaurar console.warn al desmontar el componente
      return () => {
        console.warn = originalWarn
      }
    }
  }, [])

  return null
}
