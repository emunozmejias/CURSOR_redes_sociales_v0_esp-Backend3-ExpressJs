"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_routes_1 = require("./routes/auth.routes");
const app = (0, express_1.default)();
const PORT = process.env.AUTH_PORT || 3002;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Health check
app.get('/health', (req, res) => {
    res.json({
        service: 'auth',
        status: 'ok',
        timestamp: new Date().toISOString(),
    });
});
// Rutas de autenticación
app.use('/', auth_routes_1.authRoutes);
// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error en Auth Service:', err.message);
    res.status(500).json({
        success: false,
        error: 'Error interno del servicio de autenticación',
    });
});
// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Ruta no encontrada en Auth Service',
    });
});
// Iniciar servidor
app.listen(PORT, () => {
    console.log('');
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║           🔐 AUTH SERVICE - SocialApp                 ║');
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log(`║  Servidor:    http://localhost:${PORT}                    ║`);
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log('║  Endpoints:                                           ║');
    console.log('║  → POST /register    Registrar usuario                ║');
    console.log('║  → POST /login       Iniciar sesión                   ║');
    console.log('║  → POST /logout      Cerrar sesión                    ║');
    console.log('║  → GET  /verify      Verificar token                  ║');
    console.log('║  → GET  /me          Obtener usuario actual           ║');
    console.log('║  → GET  /health      Health check                     ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
    console.log('');
});
exports.default = app;
