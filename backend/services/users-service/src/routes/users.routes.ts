import { Router } from 'express'
import {
  getProfile,
  updateProfile,
  getUserById,
} from '../controllers/users.controller'

const router = Router()

// =====================================
// RUTAS DE PERFIL (usuario actual)
// =====================================

// GET /profile - Obtener perfil del usuario actual
router.get('/profile', getProfile)

// PUT /profile - Actualizar perfil del usuario actual
router.put('/profile', updateProfile)

// =====================================
// RUTAS DE USUARIOS (públicas)
// =====================================

// GET /:id - Obtener información pública de un usuario
router.get('/:id', getUserById)

export { router as usersRoutes }
