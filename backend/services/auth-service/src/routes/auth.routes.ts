import { Router } from 'express'
import { 
  register, 
  login, 
  logout, 
  verifyToken, 
  getCurrentUser 
} from '../controllers/auth.controller'
import { validateRequest } from '../middleware/validate.middleware'
import { registerSchema, loginSchema } from '../schemas/auth.schemas'

const router = Router()

// POST /register - Registrar nuevo usuario
router.post('/register', validateRequest(registerSchema), register)

// POST /login - Iniciar sesión
router.post('/login', validateRequest(loginSchema), login)

// POST /logout - Cerrar sesión
router.post('/logout', logout)

// GET /verify - Verificar token
router.get('/verify', verifyToken)

// GET /me - Obtener usuario actual
router.get('/me', getCurrentUser)

export { router as authRoutes }
