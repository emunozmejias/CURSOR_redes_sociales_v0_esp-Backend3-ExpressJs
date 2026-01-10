"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
exports.logout = logout;
exports.verifyToken = verifyToken;
exports.getCurrentUser = getCurrentUser;
const auth_service_1 = require("../services/auth.service");
const shared_1 = require("@socialapp/shared");
/**
 * POST /register
 * Registra un nuevo usuario
 */
async function register(req, res) {
    try {
        const { email, password, username } = req.body;
        const result = await auth_service_1.authService.register(email, password, username);
        if (!result.success) {
            return res.status(400).json((0, shared_1.errorResponse)(result.error));
        }
        res.status(201).json((0, shared_1.successResponse)(result.data, 'Usuario registrado exitosamente'));
    }
    catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al registrar usuario'));
    }
}
/**
 * POST /login
 * Inicia sesión de usuario
 */
async function login(req, res) {
    try {
        const { email, password } = req.body;
        const result = await auth_service_1.authService.login(email, password);
        if (!result.success) {
            return res.status(401).json((0, shared_1.errorResponse)(result.error));
        }
        res.json((0, shared_1.successResponse)(result.data, 'Inicio de sesión exitoso'));
    }
    catch (error) {
        console.error('Error en login:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al iniciar sesión'));
    }
}
/**
 * POST /logout
 * Cierra la sesión del usuario
 */
async function logout(req, res) {
    // Con Firebase, el logout se maneja principalmente en el cliente
    // Aquí podríamos invalidar tokens si usáramos una lista negra
    res.json((0, shared_1.successResponse)(null, 'Sesión cerrada exitosamente'));
}
/**
 * GET /verify
 * Verifica si un token es válido
 */
async function verifyToken(req, res) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json((0, shared_1.errorResponse)('Token no proporcionado'));
        }
        const token = authHeader.split(' ')[1];
        const result = await auth_service_1.authService.verifyToken(token);
        if (!result.success) {
            return res.status(401).json((0, shared_1.errorResponse)(result.error));
        }
        res.json((0, shared_1.successResponse)(result.data, 'Token válido'));
    }
    catch (error) {
        console.error('Error verificando token:', error);
        res.status(401).json((0, shared_1.errorResponse)('Token inválido'));
    }
}
/**
 * GET /me
 * Obtiene los datos del usuario actual
 */
async function getCurrentUser(req, res) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const token = authHeader.split(' ')[1];
        const result = await auth_service_1.authService.getCurrentUser(token);
        if (!result.success) {
            return res.status(401).json((0, shared_1.errorResponse)(result.error));
        }
        res.json((0, shared_1.successResponse)(result.data));
    }
    catch (error) {
        console.error('Error obteniendo usuario:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener usuario'));
    }
}
