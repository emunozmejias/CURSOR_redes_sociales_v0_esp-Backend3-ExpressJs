"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorCodes = void 0;
exports.successResponse = successResponse;
exports.errorResponse = errorResponse;
/**
 * Crea una respuesta exitosa
 */
function successResponse(data, message) {
    return {
        success: true,
        data,
        message,
    };
}
/**
 * Crea una respuesta de error
 */
function errorResponse(error, details) {
    return {
        success: false,
        error,
        details,
    };
}
/**
 * Códigos de error comunes
 */
exports.ErrorCodes = {
    UNAUTHORIZED: 'No autorizado',
    FORBIDDEN: 'Acceso denegado',
    NOT_FOUND: 'Recurso no encontrado',
    VALIDATION_ERROR: 'Error de validación',
    INTERNAL_ERROR: 'Error interno del servidor',
    SERVICE_UNAVAILABLE: 'Servicio no disponible',
};
