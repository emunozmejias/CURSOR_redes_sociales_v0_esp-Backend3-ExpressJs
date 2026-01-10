"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRoutes = void 0;
const express_1 = require("express");
const users_controller_1 = require("../controllers/users.controller");
const router = (0, express_1.Router)();
exports.usersRoutes = router;
// =====================================
// RUTAS DE PERFIL (usuario actual)
// =====================================
// GET /profile - Obtener perfil del usuario actual
router.get('/profile', users_controller_1.getProfile);
// PUT /profile - Actualizar perfil del usuario actual
router.put('/profile', users_controller_1.updateProfile);
// =====================================
// RUTAS DE USUARIOS (públicas)
// =====================================
// GET /:id - Obtener información pública de un usuario
router.get('/:id', users_controller_1.getUserById);
