import { Request, Response } from 'express'
import { usersService } from '../services/users.service'
import { successResponse, errorResponse } from '@socialapp/shared'

/**
 * GET /profile
 * Obtiene el perfil completo del usuario actual
 */
export async function getProfile(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const profile = await usersService.getUserProfile(req.user.uid)
    
    if (!profile) {
      return res.status(404).json(errorResponse('Perfil no encontrado'))
    }

    res.json(successResponse(profile))
  } catch (error) {
    console.error('Error obteniendo perfil:', error)
    res.status(500).json(errorResponse('Error al obtener perfil'))
  }
}

/**
 * PUT /profile
 * Actualiza el perfil del usuario actual
 */
export async function updateProfile(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'))
    }

    const { displayName, bio, location, website, photoURL } = req.body

    // Validaciones
    if (displayName !== undefined) {
      if (typeof displayName !== 'string' || displayName.length > 50) {
        return res.status(400).json(errorResponse('El nombre no puede exceder 50 caracteres'))
      }
    }

    if (bio !== undefined) {
      if (typeof bio !== 'string' || bio.length > 160) {
        return res.status(400).json(errorResponse('La biografía no puede exceder 160 caracteres'))
      }
    }

    if (location !== undefined) {
      if (typeof location !== 'string' || location.length > 50) {
        return res.status(400).json(errorResponse('La ubicación no puede exceder 50 caracteres'))
      }
    }

    if (website !== undefined) {
      if (typeof website !== 'string' || website.length > 100) {
        return res.status(400).json(errorResponse('El sitio web no puede exceder 100 caracteres'))
      }
    }

    const result = await usersService.updateProfile(req.user.uid, {
      displayName,
      bio,
      location,
      website,
      photoURL,
    })

    if (!result.success) {
      return res.status(400).json(errorResponse(result.error!))
    }

    res.json(successResponse(null, 'Perfil actualizado exitosamente'))
  } catch (error) {
    console.error('Error actualizando perfil:', error)
    res.status(500).json(errorResponse('Error al actualizar perfil'))
  }
}

/**
 * GET /:id
 * Obtiene información pública de un usuario por ID
 */
export async function getUserById(req: Request, res: Response) {
  try {
    const { id } = req.params
    const user = await usersService.getUserById(id)
    
    if (!user) {
      return res.status(404).json(errorResponse('Usuario no encontrado'))
    }

    res.json(successResponse(user))
  } catch (error) {
    console.error('Error obteniendo usuario:', error)
    res.status(500).json(errorResponse('Error al obtener usuario'))
  }
}
