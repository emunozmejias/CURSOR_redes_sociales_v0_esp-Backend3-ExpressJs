import express from 'express'
import cors from 'cors'
import { postsRoutes } from './routes/posts.routes'
import { authMiddleware } from './middleware/auth.middleware'

const app = express()
const PORT = process.env.POSTS_PORT || 3003

// Middleware
app.use(cors())
app.use(express.json())

// Health check (público)
app.get('/health', (req, res) => {
  res.json({ 
    service: 'posts', 
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
})

// Middleware de autenticación (opcional para GET, requerido para otros)
app.use(authMiddleware)

// Rutas de posts
app.use('/', postsRoutes)

// Manejo de errores
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error en Posts Service:', err.message)
  res.status(500).json({
    success: false,
    error: 'Error interno del servicio de publicaciones',
  })
})

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada en Posts Service',
  })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log('')
  console.log('╔═══════════════════════════════════════════════════════╗')
  console.log('║           📝 POSTS SERVICE - SocialApp                ║')
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log(`║  Servidor:    http://localhost:${PORT}                    ║`)
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log('║  Endpoints:                                           ║')
  console.log('║  → GET    /              Listar posts                 ║')
  console.log('║  → GET    /:id          Obtener post                  ║')
  console.log('║  → GET    /user/:userId Posts de usuario              ║')
  console.log('║  → POST   /              Crear post                   ║')
  console.log('║  → PUT    /:id          Actualizar post               ║')
  console.log('║  → DELETE /:id          Eliminar post                 ║')
  console.log('║  → POST   /:id/like     Toggle like                   ║')
  console.log('║  → GET    /:id/comments Listar comentarios            ║')
  console.log('║  → POST   /:id/comments Agregar comentario            ║')
  console.log('║  → GET    /health       Health check                  ║')
  console.log('╚═══════════════════════════════════════════════════════╝')
  console.log('')
})

export default app
