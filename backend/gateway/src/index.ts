import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import { createProxyMiddleware, Options } from 'http-proxy-middleware'
import { errorMiddleware } from './middleware/error.middleware'

const app = express()
const PORT = process.env.GATEWAY_PORT || 3001

// Configuración de servicios
const SERVICES = {
  auth: process.env.AUTH_SERVICE_URL || 'http://localhost:3002',
  posts: process.env.POSTS_SERVICE_URL || 'http://localhost:3003',
  users: process.env.USERS_SERVICE_URL || 'http://localhost:3004',
}

// Middleware de seguridad
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}))

// CORS - Permitir frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// Rate limiting - Limitar peticiones por IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por ventana por IP
  message: { 
    success: false,
    error: 'Demasiadas peticiones, intenta más tarde' 
  },
  standardHeaders: true,
  legacyHeaders: false,
})
app.use(limiter)

// Logging de peticiones
app.use(morgan('combined'))

// Parse JSON para rutas propias del gateway
app.use(express.json())

// Health check del Gateway
app.get('/health', (req, res) => {
  res.json({ 
    service: 'gateway',
    status: 'ok', 
    timestamp: new Date().toISOString(),
    services: SERVICES,
  })
})

// Health check de todos los servicios
app.get('/health/all', async (req, res) => {
  const healthChecks = await Promise.allSettled([
    fetch(`${SERVICES.auth}/health`).then(r => r.json()),
    fetch(`${SERVICES.posts}/health`).then(r => r.json()),
    fetch(`${SERVICES.users}/health`).then(r => r.json()),
  ])

  res.json({
    gateway: { status: 'ok' },
    auth: healthChecks[0].status === 'fulfilled' ? healthChecks[0].value : { status: 'error' },
    posts: healthChecks[1].status === 'fulfilled' ? healthChecks[1].value : { status: 'error' },
    users: healthChecks[2].status === 'fulfilled' ? healthChecks[2].value : { status: 'error' },
  })
})

// Opciones comunes para el proxy
const proxyOptions = (target: string, pathRewrite: Record<string, string>): Options => ({
  target,
  changeOrigin: true,
  pathRewrite,
  onError: (err, req, res) => {
    console.error(`Proxy error to ${target}:`, err.message)
    const response = res as express.Response
    response.status(503).json({ 
      success: false,
      error: 'Servicio no disponible temporalmente' 
    })
  },
  onProxyReq: (proxyReq, req) => {
    // Pasar headers de autenticación
    if (req.headers.authorization) {
      proxyReq.setHeader('Authorization', req.headers.authorization)
    }
    
    // Si hay body, reenviarlo
    if (req.body && Object.keys(req.body).length > 0) {
      const bodyData = JSON.stringify(req.body)
      proxyReq.setHeader('Content-Type', 'application/json')
      proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData))
      proxyReq.write(bodyData)
    }
  },
})

// =====================================
// RUTAS PROXY A MICROSERVICIOS
// =====================================

// Proxy a Auth Service: /api/auth/* -> AUTH_SERVICE/*
app.use('/api/auth', createProxyMiddleware(
  proxyOptions(SERVICES.auth, { '^/api/auth': '' })
))

// Proxy a Posts Service: /api/posts/* -> POSTS_SERVICE/*
app.use('/api/posts', createProxyMiddleware(
  proxyOptions(SERVICES.posts, { '^/api/posts': '' })
))

// Proxy a Users Service: /api/users/* -> USERS_SERVICE/*
app.use('/api/users', createProxyMiddleware(
  proxyOptions(SERVICES.users, { '^/api/users': '' })
))

// =====================================
// MANEJO DE ERRORES
// =====================================

// Middleware de errores
app.use(errorMiddleware)

// 404 para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Ruta no encontrada',
    path: req.path,
  })
})

// =====================================
// INICIAR SERVIDOR
// =====================================

app.listen(PORT, () => {
  console.log('')
  console.log('╔═══════════════════════════════════════════════════════╗')
  console.log('║           🚀 API GATEWAY - SocialApp                  ║')
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log(`║  Gateway:     http://localhost:${PORT}                    ║`)
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log('║  Servicios configurados:                              ║')
  console.log(`║  → Auth:      ${SERVICES.auth.padEnd(38)}║`)
  console.log(`║  → Posts:     ${SERVICES.posts.padEnd(38)}║`)
  console.log(`║  → Users:     ${SERVICES.users.padEnd(38)}║`)
  console.log('╠═══════════════════════════════════════════════════════╣')
  console.log('║  Endpoints:                                           ║')
  console.log('║  → /api/auth/*   → Auth Service                       ║')
  console.log('║  → /api/posts/*  → Posts Service                      ║')
  console.log('║  → /api/users/*  → Users Service                      ║')
  console.log('║  → /health       → Health check                       ║')
  console.log('╚═══════════════════════════════════════════════════════╝')
  console.log('')
})

export default app
