"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postsRoutes = void 0;
const express_1 = require("express");
const posts_controller_1 = require("../controllers/posts.controller");
const router = (0, express_1.Router)();
exports.postsRoutes = router;
// =====================================
// RUTAS DE POSTS
// =====================================
// GET / - Obtener todos los posts (público)
router.get('/', posts_controller_1.getAllPosts);
// GET /user/:userId - Obtener posts de un usuario (público)
router.get('/user/:userId', posts_controller_1.getUserPosts);
// GET /:id - Obtener un post por ID (público)
router.get('/:id', posts_controller_1.getPostById);
// POST / - Crear un nuevo post (requiere auth)
router.post('/', posts_controller_1.createPost);
// PUT /:id - Actualizar un post (requiere auth + ser autor)
router.put('/:id', posts_controller_1.updatePost);
// DELETE /:id - Eliminar un post (requiere auth + ser autor)
router.delete('/:id', posts_controller_1.deletePost);
// =====================================
// RUTAS DE LIKES
// =====================================
// POST /:id/like - Dar/quitar like a un post (requiere auth)
router.post('/:id/like', posts_controller_1.toggleLike);
// =====================================
// RUTAS DE COMENTARIOS
// =====================================
// GET /:id/comments - Obtener comentarios de un post (público)
router.get('/:id/comments', posts_controller_1.getComments);
// POST /:id/comments - Agregar comentario a un post (requiere auth)
router.post('/:id/comments', posts_controller_1.addComment);
