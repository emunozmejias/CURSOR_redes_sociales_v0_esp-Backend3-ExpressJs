"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const users_routes_1 = require("./routes/users.routes");
const auth_middleware_1 = require("./middleware/auth.middleware");
const app = (0, express_1.default)();
const PORT = process.env.USERS_PORT || 3004;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Health check (público)
app.get('/health', (req, res) => {
    res.json({
        service: 'users',
        status: 'ok',
        timestamp: new Date().toISOString(),
    });
});
// Middleware de autenticación
app.use(auth_middleware_1.authMiddleware);
// Rutas de usuarios
app.use('/', users_routes_1.usersRoutes);
// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error en Users Service:', err.message);
    res.status(500).json({
        success: false,
        error: 'Error interno del servicio de usuarios',
    });
});
// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Ruta no encontrada en Users Service',
    });
});
// Iniciar servidor
app.listen(PORT, () => {
    console.log('');
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║           👤 USERS SERVICE - SocialApp                ║');
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log(`║  Servidor:    http://localhost:${PORT}                    ║`);
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log('║  Endpoints:                                           ║');
    console.log('║  → GET  /profile      Obtener perfil actual           ║');
    console.log('║  → PUT  /profile      Actualizar perfil               ║');
    console.log('║  → GET  /:id          Obtener usuario por ID          ║');
    console.log('║  → GET  /health       Health check                    ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
    console.log('');
});
exports.default = app;
