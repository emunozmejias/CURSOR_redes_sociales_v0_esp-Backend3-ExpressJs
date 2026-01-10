import { Request, Response, NextFunction } from 'express'
import { auth } from '@socialapp/shared'

// Extender Request para incluir el usuario autenticado
declare global {
  namespace Express {
    interface Request {
      user?: {
        uid: string
        email: string
      }
    }
  }
}

/**
 * Middleware de autenticación
 * Requiere token válido para todas las rutas
 */
export async function authMiddleware(
  req: Request, 
  res: Response, 
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: 'Autenticación requerida',
    })
    return
  }

  try {
    const token = authHeader.split(' ')[1]
    const decodedToken = await auth.verifyIdToken(token)
    
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
    }
    
    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Token inválido o expirado',
    })
  }
}
