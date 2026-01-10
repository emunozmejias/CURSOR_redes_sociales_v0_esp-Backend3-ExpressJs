import { Request, Response, NextFunction } from 'express'
import { z, ZodError } from 'zod'

/**
 * Middleware de validación usando Zod
 * Valida body, query y params de la petición
 */
export function validateRequest(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      })
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map(e => ({
          field: e.path.slice(1).join('.'), // Quitar 'body.' del path
          message: e.message,
        }))

        return res.status(400).json({
          success: false,
          error: 'Error de validación',
          details: errors,
        })
      }
      next(error)
    }
  }
}
