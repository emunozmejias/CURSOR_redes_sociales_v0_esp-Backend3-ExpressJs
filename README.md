


PROMPT:
Explicame que alternativas tengo para hacer que esta aplicación se transforme en una arquitectura de microservicios implementando un backend separado del frontend.

Alternativa 1: Backend con Express.js + Firebase Admin SDK
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                  (Next.js - Solo UI)                            │
│                                                                  │
│   Fetch API / Axios → llamadas REST a microservicios            │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY                                   │
│              (Express.js / Kong / Nginx)                        │
│                    Puerto: 3001                                  │
└───────┬───────────────┬───────────────┬─────────────────────────┘
        │               │               │
        ▼               ▼               ▼
┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│  Auth Service │ │  Posts Service│ │  Users Service│
│   Puerto:3002 │ │   Puerto:3003 │ │   Puerto:3004 │
│  ───────────  │ │  ───────────  │ │  ───────────  │
│  - login      │ │  - CRUD posts │ │  - perfiles   │
│  - register   │ │  - likes      │ │  - avatars    │
│  - verify JWT │ │  - comments   │ │  - settings   │
└───────┬───────┘ └───────┬───────┘ └───────┬───────┘
        │               │               │
        └───────────────┼───────────────┘
                        ▼
              ┌─────────────────┐
              │    Firebase     │
              │  (Admin SDK)    │
              └─────────────────┘

Alternativa 2: Backend con NestJS + PostgreSQL
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                  (Next.js - Solo UI)                            │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY                                   │
│                 (NestJS Gateway)                                │
│              - Rate limiting                                     │
│              - Authentication                                    │
│              - Request routing                                   │
└───────┬───────────────┬───────────────┬─────────────────────────┘
        │               │               │
        ▼               ▼               ▼
┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│  Auth Module  │ │  Posts Module │ │  Users Module │
│  ───────────  │ │  ───────────  │ │  ───────────  │
│  Passport.js  │ │  Prisma ORM   │ │  Prisma ORM   │
│  JWT Strategy │ │               │ │               │
└───────────────┘ └───────────────┘ └───────────────┘
        │               │               │
        └───────────────┼───────────────┘
                        ▼
              ┌─────────────────┐
              │   PostgreSQL    │
              │  (o MySQL)      │
              └─────────────────┘

Alternativa 3: Next.js API Routes + Base de Datos Externa
┌─────────────────────────────────────────────────────────────────┐
│                       NEXT.JS                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    FRONTEND                                 │ │
│  │                 (React Components)                          │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                      │
│  ┌────────────────────────▼───────────────────────────────────┐ │
│  │                    API ROUTES                               │ │
│  │                 /api/auth/[...auth]                         │ │
│  │                 /api/posts/[...posts]                       │ │
│  │                 /api/users/[...users]                       │ │
│  └────────────────────────┬───────────────────────────────────┘ │
└───────────────────────────┼─────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│   Supabase    │   │   PlanetScale │   │    MongoDB    │
│  (PostgreSQL  │   │   (MySQL)     │   │    Atlas      │
│   + Auth)     │   │               │   │               │
└───────────────┘   └───────────────┘   └───────────────┘





PROMPT:
Explicame paso a paso como transformar esta aplicación para implementar la Alternativa 1: Backend con Express.js + Firebase Admin SDK

(recorde que tengo que copiar el archivo .env.local desde proyecto anterior)

📁 FASE 1: Reorganizar Estructura de Carpetas
📦 FASE 2: Configurar Backend (Express + TypeScript + Shared Module)
🚪 FASE 3: Implementar API Gateway
🔐 FASE 4: Implementar Auth Service
📝 FASE 5: Implementar Posts Service
👤 FASE 6: Implementar Users Service
🎨 FASE 7: Modificar Frontend

(en este punto ejecute los componentes de la aplicación, probe, concursor corregi problema con .env del shared y corregi un warning del front)



PROMPT:
Quiero que implementes uno a uno cada uno de estos 7 pasos mas el bonus pero antes de avanzar al paso siguiente realiza una verificación del paso y espera mi confirmación  

(He tenido que recordar en las interacciones que use: nvm use 20.19.6)

PROMPT:
Antes de avanzar al Bonus (Configurar Docker Compose), explicame como ejecutar la aplicación porque la voy a probar en Chrome, espera mi confirmación para avanzar o reporte de errores


PROMPT:
Ahora continua con el Bonus de Docker Compose

PROMPT:
Sin considerar el uso de docker explicame la estructura del proyecto, sus componentes y aquitectura. Explicame si existe un frontend y un backend definido para este proyecto, en que tecnologias estan construidos y como interactuan entre ellos.

PROMPT:
Ahora explicame la arquitectura del proyecto usando docker y como ejecutarlo con docker

#############################################################

📚 Estructura y arquitectura del proyecto SocialApp

Visión general

Es una red social con arquitectura de microservicios separando frontend y backend. Utiliza Firebase como backend de datos y autenticación.

Estructura del proyecto

CURSOR_redes_sociales_v0_esp-Backend3-ExpressJs/
│
├── frontend/              # Aplicación Frontend (Next.js)
├── backend/               # Backend con Microservicios
│   ├── gateway/          # API Gateway (Proxy)
│   ├── services/         # Microservicios individuales
│   │   ├── auth-service/
│   │   ├── posts-service/
│   │   └── users-service/
│   └── shared/           # Módulo compartido (común a todos)
│
└── docker-compose.yml    # Configuración Docker (opcional)


Frontend (Next.js)

Tecnologías

- Framework: Next.js 16.0.10 (App Router)
- UI: React 19.2.0
- Lenguaje: TypeScript 5.x
- Estilos: Tailwind CSS 4.1.9
- Componentes UI: shadcn/ui (Radix UI)
- Autenticación: Firebase Client SDK 12.7.0
- Iconos: Lucide React
- Formularios: react-hook-form + Zod

Estructura del frontend

frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Página principal (estado global)
│   ├── layout.tsx         # Layout raíz con AuthProvider
│   └── globals.css        # Estilos globales
│
├── components/            # Componentes React
│   ├── ui/               # Componentes shadcn/ui (reutilizables)
│   ├── auth-modal.tsx    # Modal de login/registro
│   ├── feed.tsx          # Lista de posts
│   ├── post-card.tsx     # Tarjeta individual de post
│   ├── create-post.tsx   # Formulario para crear posts
│   ├── profile.tsx       # Perfil de usuario
│   └── header.tsx        # Barra de navegación
│
├── lib/                  # Lógica de negocio y utilidades
│   ├── api-client.ts     # Cliente HTTP para backend
│   ├── auth-context.tsx  # Context de autenticación (React)
│   ├── firebase.ts       # Configuración Firebase Client SDK
│   └── utils.ts          # Utilidades (cn() para clases CSS)
│
└── types/                # Tipos TypeScript
    └── post.ts           # Tipos relacionados con posts


Responsabilidades del frontend

1. UI/UX: renderiza la interfaz
2. Estado del cliente: maneja estado local con React
3. Autenticación cliente: usa Firebase Client SDK para login/registro
4. Comunicación: HTTP (fetch) hacia el API Gateway
5. Validación de formularios: Zod + react-hook-form

Backend (Microservicios con Express.js)

Tecnologías

- Runtime: Node.js 20.x
- Framework: Express.js
- Lenguaje: TypeScript 5.x
- Autenticación backend: Firebase Admin SDK 12.0.0
- Base de datos: Firebase Firestore (vía Admin SDK)
- Validación: Zod
- Proxy: http-proxy-middleware (en Gateway)


Componentes del backend

1. API Gateway (backend/gateway/)

Puerto: 3001

Propósito: punto de entrada único que enruta peticiones a los microservicios.

Funcionalidades:

- Proxy inverso con http-proxy-middleware
- Seguridad: CORS, Helmet, Rate Limiting
- Logging con Morgan
- Health checks (/health, /health/all)
- Reescritura de rutas:
-- /api/auth/* → Auth Service (puerto 3002)
-- /api/posts/* → Posts Service (puerto 3003)
-- /api/users/* → Users Service (puerto 3004)

Tecnologías clave:

- express
- http-proxy-middleware
- cors, helmet, morgan
- express-rate-limit


El API Gateway es crucial en arquitecturas de microservicios porque:

1. Simplifica el frontend
2. Centraliza seguridad y políticas
3. Facilita mantenimiento y escalabilidad
4. Mejora la observabilidad
5. Permite evolucionar servicios sin afectar clientes
6. En tu proyecto, el API Gateway permite que el frontend se comunique con una sola URL (http://localhost:3001/api) y maneja el enrutamiento a los servicios internos, la seguridad, el rate limiting y el logging de forma centralizada.



2. Auth Service (backend/services/auth-service/)

Puerto: 3002

Propósito: autenticación y gestión de usuarios.

Endpoints:

- POST /register - Registro
- POST /login - Iniciar sesión
- POST /logout - Cerrar sesión
- GET /verify - Verificar token
- GET /me - Datos del usuario actual

Flujo de autenticación:

1. Frontend: usuario registra/inicia sesión con Firebase Client SDK
2. Frontend: obtiene ID token de Firebase
3. Frontend: envía ID token al backend en header Authorization: Bearer <token>
4. Backend: verifica token con Firebase Admin SDK
5. Backend: devuelve datos del usuario

Dependencias:

- Firebase Admin SDK (crear/verificar usuarios)
- Firestore (perfiles)
- Módulo @socialapp/shared (tipos y Firebase Admin config)


3. Posts Service (backend/services/posts-service/)

Puerto: 3003

Propósito: CRUD de posts, likes y comentarios.

Endpoints:

- GET / - Listar posts
- GET /:id - Obtener post
- GET /user/:userId - Posts de un usuario
- POST / - Crear post
- PUT /:id - Actualizar post
- DELETE /:id - Eliminar post
- POST /:id/like - Toggle like
- GET /:id/comments - Listar comentarios
- POST /:id/comments - Agregar comentario

Seguridad:

- Middleware de autenticación (verifica token)
- Operaciones de escritura requieren autenticación
- Lectura puede ser pública

Datos:
- Almacena posts en Firestore
- Colección: posts
- Subcolecciones: comments dentro de cada post


4. Users Service (backend/services/users-service/)

Puerto: 3004

Propósito: gestión de perfiles.

Endpoints:

- GET /profile - Perfil del usuario actual
- PUT /profile - Actualizar perfil
- GET /:id - Perfil público de un usuario

Datos:
- Almacena perfiles en Firestore
- Colección: users
- Campos: username, displayName, bio, location, website, photoURL, etc.


5. Módulo Shared (backend/shared/)

Propósito: código compartido entre servicios.

Contenido:

- Configuración de Firebase Admin SDK
- Tipos TypeScript (User, Post, Comment, etc.)
- Utilidades (respuestas API estandarizadas)
- Inicialización centralizada de Firebase Admin

Estructura:

shared/
├── src/
│   ├── config/
│   │   └── firebase-admin.ts    # Inicialización Firebase Admin
│   ├── types/
│   │   ├── user.types.ts        # Tipos de usuario
│   │   └── post.types.ts        # Tipos de posts
│   └── utils/
│       └── response.utils.ts    # Utilidades de respuesta API
└── package.json                 # Publicado como @socialapp/shared

Uso:
Cada servicio importa desde @socialapp/shared:

import { auth, db, firebaseAdmin } from '@socialapp/shared'
import type { User, Post } from '@socialapp/shared'

Interacción entre componentes

Flujo de comunicación

┌─────────────┐
│   Usuario   │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  React Components (UI)                               │  │
│  └────────────┬─────────────────────────────────────────┘  │
│               │                                             │
│  ┌────────────▼─────────────────────────────────────────┐  │
│  │  lib/api-client.ts                                   │  │
│  │  - Obtiene token de Firebase Client SDK              │  │
│  │  - Hace peticiones HTTP al API Gateway               │  │
│  └────────────┬─────────────────────────────────────────┘  │
│               │                                             │
│  ┌────────────▼─────────────────────────────────────────┐  │
│  │  lib/firebase.ts                                     │  │
│  │  - Firebase Client SDK (solo autenticación)          │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP (fetch) + Bearer Token
                            │ http://localhost:3001/api/*
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   API GATEWAY (Puerto 3001)                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  - CORS, Helmet, Rate Limiting                       │  │
│  │  - Proxy a microservicios                            │  │
│  └────────────┬─────────────────────────────────────────┘  │
└───────────────┼─────────────────────────────────────────────┘
                │
        ┌───────┼───────┐
        │       │       │
        ▼       ▼       ▼
┌──────────┐ ┌──────────┐ ┌──────────┐
│  AUTH    │ │  POSTS   │ │  USERS   │
│ Service  │ │ Service  │ │ Service  │
│ :3002    │ │ :3003    │ │ :3004    │
└────┬─────┘ └────┬─────┘ └────┬─────┘
     │            │            │
     └────────────┼────────────┘
                  │
                  ▼
        ┌─────────────────────┐
        │  @socialapp/shared  │
        │  - Firebase Admin   │
        │  - Tipos comunes    │
        └──────────┬──────────┘
                   │
                   ▼
        ┌─────────────────────┐
        │   Firebase (Cloud)  │
        │  - Auth             │
        │  - Firestore        │
        │  - Storage          │
        └─────────────────────┘


Ejemplo: crear un post

1. Usuario en el frontend:

   // frontend/components/create-post.tsx
   const handleSubmit = async () => {
     const response = await postsApi.create(content, imageUrl)
   }

2. Frontend → API Gateway:

   // frontend/lib/api-client.ts
   async function request(endpoint, options) {
     const token = await getAuthToken() // Obtiene token de Firebase Client SDK
     headers['Authorization'] = `Bearer ${token}`
     fetch('http://localhost:3001/api/posts', ...)
   }

3. API Gateway → Posts Service

   // backend/gateway/src/index.ts
   app.use('/api/posts', createProxyMiddleware({
     target: 'http://localhost:3003', // Posts Service
     pathRewrite: { '^/api/posts': '' }
   }))

4. Posts Service → Verificación de token

   // backend/gateway/src/index.ts
   app.use('/api/posts', createProxyMiddleware({
     target: 'http://localhost:3003', // Posts Service
     pathRewrite: { '^/api/posts': '' }
   }))

5. Posts Service → Firestore

   // backend/gateway/src/index.ts
   app.use('/api/posts', createProxyMiddleware({
     target: 'http://localhost:3003', // Posts Service
     pathRewrite: { '^/api/posts': '' }
   }))

6. Respuesta

   Posts Service → API Gateway → Frontend

Puntos importantes

Separación de responsabilidades

- Frontend: UI y estado del cliente
- Backend: lógica de negocio y acceso a datos
- Firebase: base de datos y autenticación

Autenticación híbrida

- Cliente: Firebase Client SDK para login/registro
- Backend: Firebase Admin SDK para verificar tokens
- Token flow: Client SDK genera ID token → backend lo verifica con Admin SDK

Arquitectura de microservicios

- Cada servicio tiene su responsabilidad
- API Gateway como punto de entrada único
- Servicios independientes y escalables


Tecnologías clave por componente

Componente	Tecnologías Principales
Frontend	Next.js 16, React 19, TypeScript, Tailwind CSS, Firebase Client SDK
API Gateway	Express.js, http-proxy-middleware, CORS, Helmet, Rate Limiting
Auth Service	Express.js, Firebase Admin SDK, Zod
Posts Service	Express.js, Firebase Admin SDK, Firestore
Users Service	Express.js, Firebase Admin SDK, Firestore
Shared Module	Firebase Admin SDK, TypeScript
Base de Datos	Firebase Firestore (NoSQL)
Autenticación	Firebase Auth



Cómo ejecutar (sin Docker)

1. Frontend:

   cd frontend
   npm install
   npm run dev  # Puerto 3000

2. Backend:

   # Compilar shared
   cd backend/shared
   npm install
   npm run build

   # Iniciar Gateway
   cd ../gateway
   npm install
   npm run dev  # Puerto 3001

   # Iniciar Auth Service
   cd ../services/auth-service
   npm install
   npm run dev  # Puerto 3002

   # Iniciar Posts Service
   cd ../posts-service
   npm install
   npm run dev  # Puerto 3003

   # Iniciar Users Service
   cd ../users-service
   npm install
   npm run dev  # Puerto 3004




#############################################################


Arquitectura del proyecto con Docker

¿Qué es Docker en este contexto?
Docker empaqueta cada servicio en un contenedor con sus dependencias, ejecutándose de forma aislada. Docker Compose orquesta todos los contenedores juntos.

Arquitectura con Docker

Visión general


┌─────────────────────────────────────────────────────────────────┐
│                    DOCKER HOST (Tu Máquina)                     │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Red Docker: socialapp-network                  │  │
│  │                                                           │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │  │
│  │  │   Frontend   │  │   Gateway    │  │ Auth Service │  │  │
│  │  │  Container   │  │  Container   │  │  Container   │  │  │
│  │  │   :3000      │  │   :3001      │  │   :3002      │  │  │
│  │  └──────┬───────┘  └──────┬───────┘  └──────────────┘  │  │
│  │         │                  │                             │  │
│  │         └──────────┬───────┘                             │  │
│  │                    │                                      │  │
│  │         ┌──────────▼──────────┐                          │  │
│  │         │  Posts Service      │                          │  │
│  │         │  Container          │                          │  │
│  │         │  :3003              │                          │  │
│  │         └─────────────────────┘                          │  │
│  │                                                           │  │
│  │         ┌─────────────────────┐                          │  │
│  │         │  Users Service      │                          │  │
│  │         │  Container          │                          │  │
│  │         │  :3004              │                          │  │
│  │         └─────────────────────┘                          │  │
│  │                                                           │  │
│  │         ┌─────────────────────┐                          │  │
│  │         │  Shared Module      │                          │  │
│  │         │  (Base Image)       │                          │  │
│  │         └─────────────────────┘                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Puerto 3000 ←── Frontend (accesible desde host)               │
│  Puerto 3001 ←── Gateway (accesible desde host)                │
│  Puerto 3002 ←── Auth Service (accesible desde host)           │
│  Puerto 3003 ←── Posts Service (accesible desde host)          │
│  Puerto 3004 ←── Users Service (accesible desde host)          │
└─────────────────────────────────────────────────────────────────┘


1. Docker Compose (docker-compose.yml)

Orquesta todos los servicios. Define:

services:
  frontend:      # Next.js App
  gateway:       # API Gateway
  auth-service:  # Autenticación
  posts-service: # Posts
  users-service: # Usuarios
  shared:        # Módulo base compartido


Configuración clave:

Red interna (socialapp-network)

networks:
  socialapp-network:
    driver: bridge


- Los servicios se comunican por nombre (auth-service:3002, posts-service:3003)
- No necesitan usar localhost entre ellos
- Solo se exponen los puertos necesarios al host


Variables de entorno

environment:
  - NODE_ENV=production
  - FIREBASE_PROJECT_ID=${FIREBASE_PROJECT_ID}  # Desde .env
  - AUTH_SERVICE_URL=http://auth-service:3002   # Nombre Docker


Dependencias

depends_on:
  - auth-service
  - posts-service
  - users-service


El Gateway espera a que los servicios estén listos antes de iniciar.

Health checks

healthcheck:
  test: ["CMD-SHELL", "wget --quiet --tries=1 --spider http://localhost:3002/health || exit 1"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s


2. Dockerfiles (imágenes)

Cada servicio tiene su Dockerfile:

Frontend (frontend/Dockerfile)
Multi-stage build:

# Stage 1: Dependencies
FROM node:20.19.6-alpine AS deps
# Instalar dependencias npm

# Stage 2: Builder
FROM node:20.19.6-alpine AS builder
# Compilar Next.js (npm run build)

# Stage 3: Runner (producción)
FROM node:20.19.6-alpine AS runner
# Solo copiar archivos necesarios
# Ejecutar servidor Next.js optimizado


Características:
- Build multi-stage para imágenes más pequeñas
- Variables de entorno de build para Next.js
- Usuario no-root
- Standalone output de Next.js


Gateway (backend/gateway/Dockerfile)

FROM node:20.19.6-alpine

# 1. Construir módulo shared
COPY shared/ ./shared/
RUN cd shared && npm ci && npm run build

# 2. Instalar dependencias del gateway
COPY gateway/ ./gateway/
RUN cd gateway && npm ci

# 3. Compilar TypeScript
RUN cd gateway && npm run build

# 4. Ejecutar
CMD ["node", "dist/index.js"]

Pasos:
- Construye shared primero
- Instala dependencias del Gateway
- Compila TypeScript
- Ejecuta el servidor


Microservicios (backend/services/*/Dockerfile)

Similar al Gateway:

# Construir shared
# Instalar dependencias del servicio
# Compilar TypeScript
# Ejecutar servidor


Shared Module (backend/shared/Dockerfile)

# Stage 1: Build
FROM node:20.19.6-alpine AS builder
RUN npm ci && npm run build

# Stage 2: Production
FROM node:20.19.6-alpine
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules


Cómo ejecutar con Docker

Paso 1: Preparar el entorno

1.1. Instalar Docker Desktop

- macOS: descargar desde docker.com
- Verificar: docker --version y docker compose version

1.2. Crear archivo .env

En la raíz del proyecto, crea .env:

# Firebase Admin SDK (Backend)
FIREBASE_PROJECT_ID=tu-proyecto-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@tu-proyecto.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Firebase Client SDK (Frontend)
NEXT_PUBLIC_FIREBASE_API_KEY=tu-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef

Nota: FIREBASE_PRIVATE_KEY debe ir entre comillas y usar \n para saltos de línea.


Paso 2: Construir las imágenes

Opción A: Script helper (docker.sh)

./docker.sh build

Opción B: Docker Compose directo

docker compose build

Qué hace:

- Lee docker-compose.yml
- Construye cada imagen según su Dockerfile
- Descarga capas base y dependencias


Paso 3: Iniciar todos los servicios

Opción A: Script helper

./docker.sh up

Opción B: Docker Compose directo

docker compose up -d

Qué hace:

- Crea la red socialapp-network
- Inicia contenedores según depends_on
- Ejecuta health checks
- Expone puertos al host


Paso 4: Verificar que todo funciona

Ver estado de los contenedores

# Con script helper
./docker.sh ps

# O directamente
docker compose ps

Deberías ver:

NAME                      STATUS              PORTS
socialapp-frontend        Up                  0.0.0.0:3000->3000/tcp
socialapp-gateway         Up                  0.0.0.0:3001->3001/tcp
socialapp-auth-service    Up (healthy)        0.0.0.0:3002->3002/tcp
socialapp-posts-service   Up (healthy)        0.0.0.0:3003->3003/tcp
socialapp-users-service   Up (healthy)        0.0.0.0:3004->3004/tcp


Verificar health checks

# Con script helper
./docker.sh health

# O directamente
curl http://localhost:3001/health/all


Acceder a la aplicación

Abre: http://localhost:3000


Comandos útiles

Usando el script helper (docker.sh)

# Construir imágenes
./docker.sh build

# Iniciar servicios
./docker.sh up

# Ver logs (todos los servicios)
./docker.sh logs

# Ver logs de un servicio específico
./docker.sh logs gateway
./docker.sh logs frontend

# Ver estado
./docker.sh ps

# Verificar health checks
./docker.sh health

# Detener servicios
./docker.sh down

# Reiniciar servicios
./docker.sh restart

# Abrir shell en un contenedor
./docker.sh shell auth-service

# Limpiar contenedores y volúmenes
./docker.sh clean

# Reconstruir todo desde cero
./docker.sh rebuild





 Escalabilidad

 # Escalar posts-service a 3 instancias
docker compose up -d --scale posts-service=3


