"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllPosts = getAllPosts;
exports.getPostById = getPostById;
exports.getUserPosts = getUserPosts;
exports.createPost = createPost;
exports.updatePost = updatePost;
exports.deletePost = deletePost;
exports.toggleLike = toggleLike;
exports.getComments = getComments;
exports.addComment = addComment;
const posts_service_1 = require("../services/posts.service");
const shared_1 = require("@socialapp/shared");
/**
 * GET /
 * Obtiene todos los posts
 */
async function getAllPosts(req, res) {
    try {
        const userId = req.user?.uid;
        const posts = await posts_service_1.postsService.getAllPosts(userId);
        res.json((0, shared_1.successResponse)(posts));
    }
    catch (error) {
        console.error('Error obteniendo posts:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener publicaciones'));
    }
}
/**
 * GET /:id
 * Obtiene un post por ID
 */
async function getPostById(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.uid;
        const post = await posts_service_1.postsService.getPostById(id, userId);
        if (!post) {
            return res.status(404).json((0, shared_1.errorResponse)('Publicación no encontrada'));
        }
        res.json((0, shared_1.successResponse)(post));
    }
    catch (error) {
        console.error('Error obteniendo post:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener la publicación'));
    }
}
/**
 * GET /user/:userId
 * Obtiene posts de un usuario específico
 */
async function getUserPosts(req, res) {
    try {
        const { userId } = req.params;
        const currentUserId = req.user?.uid;
        const posts = await posts_service_1.postsService.getUserPosts(userId, currentUserId);
        res.json((0, shared_1.successResponse)(posts));
    }
    catch (error) {
        console.error('Error obteniendo posts del usuario:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener publicaciones'));
    }
}
/**
 * POST /
 * Crea un nuevo post
 */
async function createPost(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const { content, image } = req.body;
        if (!content || content.trim().length === 0) {
            return res.status(400).json((0, shared_1.errorResponse)('El contenido es requerido'));
        }
        if (content.length > 500) {
            return res.status(400).json((0, shared_1.errorResponse)('El contenido no puede exceder 500 caracteres'));
        }
        const result = await posts_service_1.postsService.createPost(req.user.uid, content, image);
        if (!result.success) {
            return res.status(400).json((0, shared_1.errorResponse)(result.error));
        }
        res.status(201).json((0, shared_1.successResponse)(result.data, 'Publicación creada exitosamente'));
    }
    catch (error) {
        console.error('Error creando post:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al crear la publicación'));
    }
}
/**
 * PUT /:id
 * Actualiza un post existente
 */
async function updatePost(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const { id } = req.params;
        const { content, image } = req.body;
        if (content && content.length > 500) {
            return res.status(400).json((0, shared_1.errorResponse)('El contenido no puede exceder 500 caracteres'));
        }
        const result = await posts_service_1.postsService.updatePost(id, req.user.uid, { content, image });
        if (!result.success) {
            const statusCode = result.error?.includes('permiso') ? 403 : 400;
            return res.status(statusCode).json((0, shared_1.errorResponse)(result.error));
        }
        res.json((0, shared_1.successResponse)(null, 'Publicación actualizada exitosamente'));
    }
    catch (error) {
        console.error('Error actualizando post:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al actualizar la publicación'));
    }
}
/**
 * DELETE /:id
 * Elimina un post
 */
async function deletePost(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const { id } = req.params;
        const result = await posts_service_1.postsService.deletePost(id, req.user.uid);
        if (!result.success) {
            const statusCode = result.error?.includes('permiso') ? 403 : 400;
            return res.status(statusCode).json((0, shared_1.errorResponse)(result.error));
        }
        res.json((0, shared_1.successResponse)(null, 'Publicación eliminada exitosamente'));
    }
    catch (error) {
        console.error('Error eliminando post:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al eliminar la publicación'));
    }
}
/**
 * POST /:id/like
 * Da o quita like a un post
 */
async function toggleLike(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const { id } = req.params;
        const result = await posts_service_1.postsService.toggleLike(id, req.user.uid);
        if (!result.success) {
            return res.status(400).json((0, shared_1.errorResponse)(result.error));
        }
        const message = result.data?.liked ? 'Like agregado' : 'Like removido';
        res.json((0, shared_1.successResponse)(result.data, message));
    }
    catch (error) {
        console.error('Error en like:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al procesar el like'));
    }
}
/**
 * GET /:id/comments
 * Obtiene los comentarios de un post
 */
async function getComments(req, res) {
    try {
        const { id } = req.params;
        const comments = await posts_service_1.postsService.getComments(id);
        res.json((0, shared_1.successResponse)(comments));
    }
    catch (error) {
        console.error('Error obteniendo comentarios:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al obtener comentarios'));
    }
}
/**
 * POST /:id/comments
 * Agrega un comentario a un post
 */
async function addComment(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, shared_1.errorResponse)('No autenticado'));
        }
        const { id } = req.params;
        const { content } = req.body;
        if (!content || content.trim().length === 0) {
            return res.status(400).json((0, shared_1.errorResponse)('El contenido es requerido'));
        }
        if (content.length > 280) {
            return res.status(400).json((0, shared_1.errorResponse)('El comentario no puede exceder 280 caracteres'));
        }
        const result = await posts_service_1.postsService.addComment(id, req.user.uid, content);
        if (!result.success) {
            return res.status(400).json((0, shared_1.errorResponse)(result.error));
        }
        res.status(201).json((0, shared_1.successResponse)(result.data, 'Comentario agregado exitosamente'));
    }
    catch (error) {
        console.error('Error agregando comentario:', error);
        res.status(500).json((0, shared_1.errorResponse)('Error al agregar comentario'));
    }
}
