import { Router } from 'express'
import {
  getAllPosts,
  getPostById,
  getUserPosts,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  getComments,
  addComment,
} from '../controllers/posts.controller'

const router = Router()

// =====================================
// RUTAS DE POSTS
// =====================================

// GET / - Obtener todos los posts (público)
router.get('/', getAllPosts)

// GET /user/:userId - Obtener posts de un usuario (público)
router.get('/user/:userId', getUserPosts)

// GET /:id - Obtener un post por ID (público)
router.get('/:id', getPostById)

// POST / - Crear un nuevo post (requiere auth)
router.post('/', createPost)

// PUT /:id - Actualizar un post (requiere auth + ser autor)
router.put('/:id', updatePost)

// DELETE /:id - Eliminar un post (requiere auth + ser autor)
router.delete('/:id', deletePost)

// =====================================
// RUTAS DE LIKES
// =====================================

// POST /:id/like - Dar/quitar like a un post (requiere auth)
router.post('/:id/like', toggleLike)

// =====================================
// RUTAS DE COMENTARIOS
// =====================================

// GET /:id/comments - Obtener comentarios de un post (público)
router.get('/:id/comments', getComments)

// POST /:id/comments - Agregar comentario a un post (requiere auth)
router.post('/:id/comments', addComment)

export { router as postsRoutes }
