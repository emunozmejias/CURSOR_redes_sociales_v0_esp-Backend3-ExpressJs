import express from 'express'
import cors from 'cors'
import { usersRoutes } from './routes/users.routes'
import { authMiddleware } from './middleware/auth.middleware'

const app = express()
const PORT = process.env.USERS_PORT || 3004

// Middleware
app.use(cors())
app.use(express.json())

// Health check (público)
app.get('/health', (req, res) => {
  res.json({ 
    service: 'users', 
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
})

// Middleware de autenticación
app.use(authMiddleware)

// Rutas de usuarios
app.use('/', usersRoutes)

// Manejo de errores
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error en Users Service:', err.message)
  res.status(500).json({
    success: false,
    error: 'Error interno del servicio de usuarios',
  })
})

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada en Users Service',
  })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log('')
  console.log('╔═══════════════════════════════════════════════════════╗')
  console.log('║           👤 USERS SERVICE - SocialApp                ║')
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log(`║  Servidor:    http://localhost:${PORT}                    ║`)
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log('║  Endpoints:                                           ║')
  console.log('║  → GET  /profile      Obtener perfil actual           ║')
  console.log('║  → PUT  /profile      Actualizar perfil               ║')
  console.log('║  → GET  /:id          Obtener usuario por ID          ║')
  console.log('║  → GET  /health       Health check                    ║')
  console.log('╚═══════════════════════════════════════════════════════╝')
  console.log('')
})

export default app
