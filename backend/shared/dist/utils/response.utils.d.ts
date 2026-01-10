/**
 * Estructura estándar de respuesta de la API
 */
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
    details?: unknown;
}
/**
 * Crea una respuesta exitosa
 */
export declare function successResponse<T>(data: T, message?: string): ApiResponse<T>;
/**
 * Crea una respuesta de error
 */
export declare function errorResponse(error: string, details?: unknown): ApiResponse;
/**
 * Códigos de error comunes
 */
export declare const ErrorCodes: {
    readonly UNAUTHORIZED: "No autorizado";
    readonly FORBIDDEN: "Acceso denegado";
    readonly NOT_FOUND: "Recurso no encontrado";
    readonly VALIDATION_ERROR: "Error de validación";
    readonly INTERNAL_ERROR: "Error interno del servidor";
    readonly SERVICE_UNAVAILABLE: "Servicio no disponible";
};
export type ErrorCode = keyof typeof ErrorCodes;
//# sourceMappingURL=response.utils.d.ts.map