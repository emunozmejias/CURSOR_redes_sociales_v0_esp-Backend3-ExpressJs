/**
 * Estructura estándar de respuesta de la API
 */
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
  details?: unknown
}

/**
 * Crea una respuesta exitosa
 */
export function successResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  }
}

/**
 * Crea una respuesta de error
 */
export function errorResponse(error: string, details?: unknown): ApiResponse {
  return {
    success: false,
    error,
    details,
  }
}

/**
 * Códigos de error comunes
 */
export const ErrorCodes = {
  UNAUTHORIZED: 'No autorizado',
  FORBIDDEN: 'Acceso denegado',
  NOT_FOUND: 'Recurso no encontrado',
  VALIDATION_ERROR: 'Error de validación',
  INTERNAL_ERROR: 'Error interno del servidor',
  SERVICE_UNAVAILABLE: 'Servicio no disponible',
} as const

export type ErrorCode = keyof typeof ErrorCodes
