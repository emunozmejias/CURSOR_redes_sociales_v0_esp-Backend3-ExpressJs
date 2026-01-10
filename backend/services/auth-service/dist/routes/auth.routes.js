"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const validate_middleware_1 = require("../middleware/validate.middleware");
const auth_schemas_1 = require("../schemas/auth.schemas");
const router = (0, express_1.Router)();
exports.authRoutes = router;
// POST /register - Registrar nuevo usuario
router.post('/register', (0, validate_middleware_1.validateRequest)(auth_schemas_1.registerSchema), auth_controller_1.register);
// POST /login - Iniciar sesión
router.post('/login', (0, validate_middleware_1.validateRequest)(auth_schemas_1.loginSchema), auth_controller_1.login);
// POST /logout - Cerrar sesión
router.post('/logout', auth_controller_1.logout);
// GET /verify - Verificar token
router.get('/verify', auth_controller_1.verifyToken);
// GET /me - Obtener usuario actual
router.get('/me', auth_controller_1.getCurrentUser);
