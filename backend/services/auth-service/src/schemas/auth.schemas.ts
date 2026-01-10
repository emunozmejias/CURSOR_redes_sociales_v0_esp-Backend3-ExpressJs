import { z } from 'zod'

/**
 * Esquema de validación para registro
 */
export const registerSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: 'El email es requerido' })
      .email('El email no es válido'),
    password: z
      .string({ required_error: 'La contraseña es requerida' })
      .min(6, 'La contraseña debe tener al menos 6 caracteres'),
    username: z
      .string({ required_error: 'El nombre de usuario es requerido' })
      .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
      .max(20, 'El nombre de usuario no puede tener más de 20 caracteres')
      .regex(/^[a-zA-Z0-9_]+$/, 'El nombre de usuario solo puede contener letras, números y guiones bajos'),
  }),
})

/**
 * Esquema de validación para login
 */
export const loginSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: 'El email es requerido' })
      .email('El email no es válido'),
    password: z
      .string({ required_error: 'La contraseña es requerida' })
      .min(1, 'La contraseña es requerida'),
  }),
})

// Tipos inferidos de los esquemas
export type RegisterInput = z.infer<typeof registerSchema>['body']
export type LoginInput = z.infer<typeof loginSchema>['body']
