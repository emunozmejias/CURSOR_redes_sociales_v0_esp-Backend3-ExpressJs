"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const posts_routes_1 = require("./routes/posts.routes");
const auth_middleware_1 = require("./middleware/auth.middleware");
const app = (0, express_1.default)();
const PORT = process.env.POSTS_PORT || 3003;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Health check (público)
app.get('/health', (req, res) => {
    res.json({
        service: 'posts',
        status: 'ok',
        timestamp: new Date().toISOString(),
    });
});
// Middleware de autenticación (opcional para GET, requerido para otros)
app.use(auth_middleware_1.authMiddleware);
// Rutas de posts
app.use('/', posts_routes_1.postsRoutes);
// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error en Posts Service:', err.message);
    res.status(500).json({
        success: false,
        error: 'Error interno del servicio de publicaciones',
    });
});
// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Ruta no encontrada en Posts Service',
    });
});
// Iniciar servidor
app.listen(PORT, () => {
    console.log('');
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║           📝 POSTS SERVICE - SocialApp                ║');
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log(`║  Servidor:    http://localhost:${PORT}                    ║`);
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log('║  Endpoints:                                           ║');
    console.log('║  → GET    /              Listar posts                 ║');
    console.log('║  → GET    /:id          Obtener post                  ║');
    console.log('║  → GET    /user/:userId Posts de usuario              ║');
    console.log('║  → POST   /              Crear post                   ║');
    console.log('║  → PUT    /:id          Actualizar post               ║');
    console.log('║  → DELETE /:id          Eliminar post                 ║');
    console.log('║  → POST   /:id/like     Toggle like                   ║');
    console.log('║  → GET    /:id/comments Listar comentarios            ║');
    console.log('║  → POST   /:id/comments Agregar comentario            ║');
    console.log('║  → GET    /health       Health check                  ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
    console.log('');
});
exports.default = app;
