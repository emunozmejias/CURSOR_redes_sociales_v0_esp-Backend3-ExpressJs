# 🐳 Guía de Docker Compose para SocialApp

Esta guía explica cómo ejecutar toda la arquitectura de microservicios usando Docker Compose.

## 📋 Prerrequisitos

1. **Docker Desktop** instalado y corriendo
2. **Docker Compose** (incluido en Docker Desktop)
3. Variables de entorno de Firebase configuradas

## 🔧 Configuración

### 1. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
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
```

**⚠️ Nota importante sobre `FIREBASE_PRIVATE_KEY`:**
- Debe estar entre comillas dobles `""`
- Los saltos de línea deben ser `\n` literales
- Si tienes el archivo JSON de credenciales, puedes extraer la private key de ahí

## 🚀 Comandos

### Construir todas las imágenes

```bash
docker compose build
```

### Iniciar todos los servicios

```bash
docker compose up
```

### Iniciar en modo detached (background)

```bash
docker compose up -d
```

### Ver logs

```bash
# Todos los servicios
docker compose logs -f

# Servicio específico
docker compose logs -f gateway
docker compose logs -f auth-service
docker compose logs -f posts-service
docker compose logs -f users-service
docker compose logs -f frontend
```

### Detener todos los servicios

```bash
docker compose down
```

### Detener y eliminar volúmenes

```bash
docker compose down -v
```

### Reconstruir un servicio específico

```bash
docker compose build gateway
docker compose up -d gateway
```

### Ver estado de los servicios

```bash
docker compose ps
```

### Ejecutar comandos dentro de un contenedor

```bash
# Ejecutar shell en un contenedor
docker compose exec gateway sh
docker compose exec auth-service sh

# Ejecutar comando específico
docker compose exec auth-service node -v
```

## 🌐 URLs de los Servicios

Una vez que todos los servicios estén corriendo:

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost:3000 | Interfaz web |
| **API Gateway** | http://localhost:3001 | Gateway principal |
| **Auth Service** | http://localhost:3002 | Microservicio de autenticación |
| **Posts Service** | http://localhost:3003 | Microservicio de posts |
| **Users Service** | http://localhost:3004 | Microservicio de usuarios |

### Health Checks

- Gateway: http://localhost:3001/health
- Auth: http://localhost:3002/health
- Posts: http://localhost:3003/health
- Users: http://localhost:3004/health
- Todos: http://localhost:3001/health/all

## 🏗️ Estructura de Servicios

```
docker compose.yml
├── gateway          → API Gateway (puerto 3001)
├── auth-service     → Servicio de autenticación (puerto 3002)
├── posts-service    → Servicio de posts (puerto 3003)
├── users-service    → Servicio de usuarios (puerto 3004)
└── frontend         → Aplicación Next.js (puerto 3000)
```

## 🔍 Verificación

### 1. Verificar que todos los contenedores están corriendo

```bash
docker compose ps
```

Deberías ver algo como:

```
NAME                      STATUS              PORTS
socialapp-gateway         Up                  0.0.0.0:3001->3001/tcp
socialapp-auth-service    Up (healthy)        0.0.0.0:3002->3002/tcp
socialapp-posts-service   Up (healthy)        0.0.0.0:3003->3003/tcp
socialapp-users-service   Up (healthy)        0.0.0.0:3004->3004/tcp
socialapp-frontend        Up                  0.0.0.0:3000->3000/tcp
```

### 2. Verificar health checks

```bash
curl http://localhost:3001/health/all
```

### 3. Abrir la aplicación

Abre tu navegador en: **http://localhost:3000**

## 🐛 Troubleshooting

### Error: "Cannot find module '@socialapp/shared'"

Esto significa que el módulo shared no se construyó correctamente. Solución:

```bash
docker compose build --no-cache shared
docker compose up --build
```

### Error: "Firebase Admin no configurado"

Verifica que las variables de entorno estén correctamente configuradas en el archivo `.env`.

### Error: "Port already in use"

Algún servicio ya está usando uno de los puertos. Solución:

1. Detén todos los servicios manuales que estén corriendo
2. O cambia los puertos en `docker compose.yml`

### Ver logs de error específicos

```bash
# Ver últimas 100 líneas de logs
docker compose logs --tail=100 gateway

# Ver logs en tiempo real
docker compose logs -f gateway
```

### Reconstruir todo desde cero

```bash
# Detener y eliminar todo
docker compose down -v

# Eliminar imágenes
docker compose rm -f

# Reconstruir todo
docker compose build --no-cache
docker compose up
```

## 📊 Gestión de Recursos

### Ver uso de recursos

```bash
docker stats
```

### Limpiar recursos no usados

```bash
# Eliminar imágenes huérfanas
docker image prune

# Eliminar todo lo no usado
docker system prune -a
```

## 🚢 Producción

Para producción, considera:

1. **Usar un archivo `.env.production`** separado
2. **Configurar HTTPS** con un reverse proxy (nginx, traefik)
3. **Usar secrets de Docker** para variables sensibles
4. **Configurar backups** de la base de datos
5. **Monitoreo y logging** (Prometheus, Grafana, ELK)
6. **Escalar servicios** según necesidad

```bash
# Escalar un servicio
docker compose up -d --scale posts-service=3
```

## 📝 Notas

- Los servicios se comunican entre sí usando nombres de red de Docker (ej: `auth-service:3002`)
- El frontend accede al gateway a través de `http://localhost:3001`
- Todos los servicios están en la red `socialapp-network`
- Los healthchecks verifican que los servicios estén saludables antes de marcar como "ready"
