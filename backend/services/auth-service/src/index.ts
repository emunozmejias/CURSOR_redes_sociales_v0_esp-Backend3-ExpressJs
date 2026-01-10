import express from 'express'
import cors from 'cors'
import { authRoutes } from './routes/auth.routes'

const app = express()
const PORT = process.env.AUTH_PORT || 3002

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    service: 'auth', 
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
})

// Rutas de autenticación
app.use('/', authRoutes)

// Manejo de errores
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error en Auth Service:', err.message)
  res.status(500).json({
    success: false,
    error: 'Error interno del servicio de autenticación',
  })
})

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada en Auth Service',
  })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log('')
  console.log('╔═══════════════════════════════════════════════════════╗')
  console.log('║           🔐 AUTH SERVICE - SocialApp                 ║')
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log(`║  Servidor:    http://localhost:${PORT}                    ║`)
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log('║  Endpoints:                                           ║')
  console.log('║  → POST /register    Registrar usuario                ║')
  console.log('║  → POST /login       Iniciar sesión                   ║')
  console.log('║  → POST /logout      Cerrar sesión                    ║')
  console.log('║  → GET  /verify      Verificar token                  ║')
  console.log('║  → GET  /me          Obtener usuario actual           ║')
  console.log('║  → GET  /health      Health check                     ║')
  console.log('╚═══════════════════════════════════════════════════════╝')
  console.log('')
})

export default app
