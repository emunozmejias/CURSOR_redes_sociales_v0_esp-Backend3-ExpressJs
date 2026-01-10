import { Request, Response } from 'express'
import { postsService } from '../services/posts.service'
import { successResponse, errorResponse } from '@socialapp/shared'

/**
 * GET /
 * Obtiene todos los posts
 */
export async function getAllPosts(req: Request, res: Response) {
  try {
    const userId = req.user?.uid
    const posts = await postsService.getAllPosts(userId)
    res.json(successResponse(posts))
  } catch (error) {
    console.error('Error obteniendo posts:', error)
    res.status(500).json(errorResponse('Error al obtener publicaciones'))
  }
}

/**
 * GET /:id
 * Obtiene un post por ID
 */
export async function getPostById(req: Request, res: Response) {
  try {
    const { id } = req.params
    const userId = req.user?.uid
    const post = await postsService.getPostById(id, userId)
    
    if (!post) {
      return res.status(404).json(errorResponse('Publicación no encontrada'))
    }
    
    res.json(successResponse(post))
  } catch (error) {
    console.error('Error obteniendo post:', error)
    res.status(500).json(errorResponse('Error al obtener la publicación'))
  }
}

/**
 * GET /user/:userId
 * Obtiene posts de un usuario específico
 */
export async function getUserPosts(req: Request, res: Response) {
  try {
    const { userId } = req.params
    const currentUserId = req.user?.uid
    const posts = await postsService.getUserPosts(userId, currentUserId)
    res.json(successResponse(posts))
  } catch (error) {
    console.error('Error obteniendo posts del usuario:', error)
    res.status(500).json(errorResponse('Error al obtener publicaciones'))
  }
}

/**
 * POST /
 * Crea un nuevo post
 */
export async function createPost(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const { content, image } = req.body
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json(errorResponse('El contenido es requerido'))
    }

    if (content.length > 500) {
      return res.status(400).json(errorResponse('El contenido no puede exceder 500 caracteres'))
    }

    const result = await postsService.createPost(req.user.uid, content, image)
    
    if (!result.success) {
      return res.status(400).json(errorResponse(result.error!))
    }

    res.status(201).json(successResponse(result.data, 'Publicación creada exitosamente'))
  } catch (error) {
    console.error('Error creando post:', error)
    res.status(500).json(errorResponse('Error al crear la publicación'))
  }
}

/**
 * PUT /:id
 * Actualiza un post existente
 */
export async function updatePost(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const { id } = req.params
    const { content, image } = req.body

    if (content && content.length > 500) {
      return res.status(400).json(errorResponse('El contenido no puede exceder 500 caracteres'))
    }

    const result = await postsService.updatePost(id, req.user.uid, { content, image })
    
    if (!result.success) {
      const statusCode = result.error?.includes('permiso') ? 403 : 400
      return res.status(statusCode).json(errorResponse(result.error!))
    }

    res.json(successResponse(null, 'Publicación actualizada exitosamente'))
  } catch (error) {
    console.error('Error actualizando post:', error)
    res.status(500).json(errorResponse('Error al actualizar la publicación'))
  }
}

/**
 * DELETE /:id
 * Elimina un post
 */
export async function deletePost(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const { id } = req.params
    const result = await postsService.deletePost(id, req.user.uid)
    
    if (!result.success) {
      const statusCode = result.error?.includes('permiso') ? 403 : 400
      return res.status(statusCode).json(errorResponse(result.error!))
    }

    res.json(successResponse(null, 'Publicación eliminada exitosamente'))
  } catch (error) {
    console.error('Error eliminando post:', error)
    res.status(500).json(errorResponse('Error al eliminar la publicación'))
  }
}

/**
 * POST /:id/like
 * Da o quita like a un post
 */
export async function toggleLike(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const { id } = req.params
    const result = await postsService.toggleLike(id, req.user.uid)
    
    if (!result.success) {
      return res.status(400).json(errorResponse(result.error!))
    }

    const message = result.data?.liked ? 'Like agregado' : 'Like removido'
    res.json(successResponse(result.data, message))
  } catch (error) {
    console.error('Error en like:', error)
    res.status(500).json(errorResponse('Error al procesar el like'))
  }
}

/**
 * GET /:id/comments
 * Obtiene los comentarios de un post
 */
export async function getComments(req: Request, res: Response) {
  try {
    const { id } = req.params
    const comments = await postsService.getComments(id)
    res.json(successResponse(comments))
  } catch (error) {
    console.error('Error obteniendo comentarios:', error)
    res.status(500).json(errorResponse('Error al obtener comentarios'))
  }
}

/**
 * POST /:id/comments
 * Agrega un comentario a un post
 */
export async function addComment(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const { id } = req.params
    const { content } = req.body

    if (!content || content.trim().length === 0) {
      return res.status(400).json(errorResponse('El contenido es requerido'))
    }

    if (content.length > 280) {
      return res.status(400).json(errorResponse('El comentario no puede exceder 280 caracteres'))
    }

    const result = await postsService.addComment(id, req.user.uid, content)
    
    if (!result.success) {
      return res.status(400).json(errorResponse(result.error!))
    }

    res.status(201).json(successResponse(result.data, 'Comentario agregado exitosamente'))
  } catch (error) {
    console.error('Error agregando comentario:', error)
    res.status(500).json(errorResponse('Error al agregar comentario'))
  }
}
