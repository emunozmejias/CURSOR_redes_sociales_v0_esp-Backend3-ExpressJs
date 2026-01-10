import { Request, Response } from 'express'
import { authService } from '../services/auth.service'
import { successResponse, errorResponse } from '@socialapp/shared'

/**
 * POST /register
 * Registra un nuevo usuario
 */
export async function register(req: Request, res: Response) {
  try {
    const { email, password, username } = req.body
    const result = await authService.register(email, password, username)
    
    if (!result.success) {
      return res.status(400).json(errorResponse(result.error!))
    }
    
    res.status(201).json(successResponse(result.data, 'Usuario registrado exitosamente'))
  } catch (error) {
    console.error('Error en registro:', error)
    res.status(500).json(errorResponse('Error al registrar usuario'))
  }
}

/**
 * POST /login
 * Inicia sesión de usuario
 */
export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body
    const result = await authService.login(email, password)
    
    if (!result.success) {
      return res.status(401).json(errorResponse(result.error!))
    }
    
    res.json(successResponse(result.data, 'Inicio de sesión exitoso'))
  } catch (error) {
    console.error('Error en login:', error)
    res.status(500).json(errorResponse('Error al iniciar sesión'))
  }
}

/**
 * POST /logout
 * Cierra la sesión del usuario
 */
export async function logout(req: Request, res: Response) {
  // Con Firebase, el logout se maneja principalmente en el cliente
  // Aquí podríamos invalidar tokens si usáramos una lista negra
  res.json(successResponse(null, 'Sesión cerrada exitosamente'))
}

/**
 * GET /verify
 * Verifica si un token es válido
 */
export async function verifyToken(req: Request, res: Response) {
  try {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(errorResponse('Token no proporcionado'))
    }
    
    const token = authHeader.split(' ')[1]
    const result = await authService.verifyToken(token)
    
    if (!result.success) {
      return res.status(401).json(errorResponse(result.error!))
    }
    
    res.json(successResponse(result.data, 'Token válido'))
  } catch (error) {
    console.error('Error verificando token:', error)
    res.status(401).json(errorResponse('Token inválido'))
  }
}

/**
 * GET /me
 * Obtiene los datos del usuario actual
 */
export async function getCurrentUser(req: Request, res: Response) {
  try {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(errorResponse('No autenticado'))
    }
    
    const token = authHeader.split(' ')[1]
    const result = await authService.getCurrentUser(token)
    
    if (!result.success) {
      return res.status(401).json(errorResponse(result.error!))
    }
    
    res.json(successResponse(result.data))
  } catch (error) {
    console.error('Error obteniendo usuario:', error)
    res.status(500).json(errorResponse('Error al obtener usuario'))
  }
}
