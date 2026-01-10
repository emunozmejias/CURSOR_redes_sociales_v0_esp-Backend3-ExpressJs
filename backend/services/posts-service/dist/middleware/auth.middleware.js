"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const shared_1 = require("@socialapp/shared");
/**
 * Middleware de autenticación
 * - GET requests: Autenticación opcional (para saber si el usuario dio like)
 * - Otros métodos: Autenticación requerida
 */
async function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    // Para GET, intentar obtener usuario pero no requerir
    if (req.method === 'GET') {
        if (authHeader && authHeader.startsWith('Bearer ')) {
            try {
                const token = authHeader.split(' ')[1];
                const decodedToken = await shared_1.auth.verifyIdToken(token);
                req.user = {
                    uid: decodedToken.uid,
                    email: decodedToken.email || '',
                };
            }
            catch {
                // Token inválido pero GET es público, continuar sin usuario
            }
        }
        next();
        return;
    }
    // Para otros métodos (POST, PUT, DELETE) requerir autenticación
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            success: false,
            error: 'Autenticación requerida',
        });
        return;
    }
    try {
        const token = authHeader.split(' ')[1];
        const decodedToken = await shared_1.auth.verifyIdToken(token);
        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email || '',
        };
        next();
    }
    catch (error) {
        res.status(401).json({
            success: false,
            error: 'Token inválido o expirado',
        });
    }
}
