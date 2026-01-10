"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = errorMiddleware;
/**
 * Middleware centralizado para manejo de errores
 */
function errorMiddleware(err, req, res, next) {
    // Log del error para debugging
    console.error('═══════════════════════════════════════');
    console.error('Error en Gateway:');
    console.error('Path:', req.path);
    console.error('Method:', req.method);
    console.error('Message:', err.message);
    console.error('Stack:', err.stack);
    console.error('═══════════════════════════════════════');
    // Determinar el código de estado
    let statusCode = 500;
    let errorMessage = 'Error interno del servidor';
    // Errores conocidos
    if (err.message.includes('ECONNREFUSED')) {
        statusCode = 503;
        errorMessage = 'Servicio no disponible';
    }
    else if (err.message.includes('timeout')) {
        statusCode = 504;
        errorMessage = 'Tiempo de espera agotado';
    }
    else if (err.message.includes('unauthorized') || err.message.includes('Unauthorized')) {
        statusCode = 401;
        errorMessage = 'No autorizado';
    }
    res.status(statusCode).json({
        success: false,
        error: errorMessage,
        ...(process.env.NODE_ENV === 'development' && {
            details: err.message,
            path: req.path,
        }),
    });
}
