"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = getProfile;
exports.updateProfile = updateProfile;
exports.getUserById = getUserById;
const users_service_1 = require("../services/users.service");
const shared_1 = require("@socialapp/shared");
/**
 * GET /profile
 * Obtiene el perfil completo del usuario actual
 */
async function getProfile(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const profile = await users_service_1.usersService.getUserProfile(req.user.uid);
        if (!profile) {
            return res.status(404).json((0, shared_1.errorResponse)('Perfil no encontrado'));
        }
        res.json((0, shared_1.successResponse)(profile));
    }
    catch (error) {
        console.error('Error obteniendo perfil:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener perfil'));
    }
}
/**
 * PUT /profile
 * Actualiza el perfil del usuario actual
 */
async function updateProfile(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const { displayName, bio, location, website, photoURL } = req.body;
        // Validaciones
        if (displayName !== undefined) {
            if (typeof displayName !== 'string' || displayName.length > 50) {
                return res.status(400).json((0, shared_1.errorResponse)('El nombre no puede exceder 50 caracteres'));
            }
        }
        if (bio !== undefined) {
            if (typeof bio !== 'string' || bio.length > 160) {
                return res.status(400).json((0, shared_1.errorResponse)('La biografía no puede exceder 160 caracteres'));
            }
        }
        if (location !== undefined) {
            if (typeof location !== 'string' || location.length > 50) {
                return res.status(400).json((0, shared_1.errorResponse)('La ubicación no puede exceder 50 caracteres'));
            }
        }
        if (website !== undefined) {
            if (typeof website !== 'string' || website.length > 100) {
                return res.status(400).json((0, shared_1.errorResponse)('El sitio web no puede exceder 100 caracteres'));
            }
        }
        const result = await users_service_1.usersService.updateProfile(req.user.uid, {
            displayName,
            bio,
            location,
            website,
            photoURL,
        });
        if (!result.success) {
            return res.status(400).json((0, shared_1.errorResponse)(result.error));
        }
        res.json((0, shared_1.successResponse)(null, 'Perfil actualizado exitosamente'));
    }
    catch (error) {
        console.error('Error actualizando perfil:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al actualizar perfil'));
    }
}
/**
 * GET /:id
 * Obtiene información pública de un usuario por ID
 */
async function getUserById(req, res) {
    try {
        const { id } = req.params;
        const user = await users_service_1.usersService.getUserById(id);
        if (!user) {
            return res.status(404).json((0, shared_1.errorResponse)('Usuario no encontrado'));
        }
        res.json((0, shared_1.successResponse)(user));
    }
    catch (error) {
        console.error('Error obteniendo usuario:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener usuario'));
    }
}
