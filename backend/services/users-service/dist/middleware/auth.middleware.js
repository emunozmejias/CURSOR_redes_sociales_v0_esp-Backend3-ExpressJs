"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const shared_1 = require("@socialapp/shared");
/**
 * Middleware de autenticación
 * Requiere token válido para todas las rutas
 */
async function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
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
