# Dockerfile para Frontend (Next.js)
FROM node:20.19.6-alpine AS base

# Instalar dependencias del sistema necesarias
RUN apk add --no-cache libc6-compat python3 make g++

# ============================================
# Stage 1: Instalar dependencias
# ============================================
FROM base AS deps
WORKDIR /app

# Copiar archivos de configuración
COPY package.json package-lock.json* ./

# Instalar solo dependencias de producción si es posible, o todas si se necesita
RUN npm ci --prefer-offline --no-audit

# ============================================
# Stage 2: Build
# ============================================
FROM base AS builder
WORKDIR /app

# Copiar node_modules desde deps
COPY --from=deps /app/node_modules ./node_modules

# Copiar resto de archivos (incluye docker-entrypoint.sh)
COPY . .

# Build arguments para variables de entorno
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_FIREBASE_API_KEY
ARG NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
ARG NEXT_PUBLIC_FIREBASE_PROJECT_ID
ARG NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
ARG NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
ARG NEXT_PUBLIC_FIREBASE_APP_ID

# Variables de entorno para build
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Pasar build args a variables de entorno
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_FIREBASE_API_KEY=${NEXT_PUBLIC_FIREBASE_API_KEY}
ENV NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=${NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN}
ENV NEXT_PUBLIC_FIREBASE_PROJECT_ID=${NEXT_PUBLIC_FIREBASE_PROJECT_ID}
ENV NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=${NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET}
ENV NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=${NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID}
ENV NEXT_PUBLIC_FIREBASE_APP_ID=${NEXT_PUBLIC_FIREBASE_APP_ID}

# Construir la aplicación
RUN npm run build || (echo "Build failed, cleaning and retrying..." && rm -rf /app/.next && npm run build)

# Limpiar archivos innecesarios después del build para reducir espacio
# Esto ayuda a liberar espacio antes de copiar al stage final
RUN if [ -d /app/.next/standalone ]; then \
      find /app/.next/standalone/node_modules -name "*.md" -delete 2>/dev/null || true; \
      find /app/.next/standalone/node_modules -name "*.map" -delete 2>/dev/null || true; \
      find /app/.next/standalone/node_modules -name "test" -type d -exec rm -rf {} + 2>/dev/null || true; \
      find /app/.next/standalone/node_modules -name "tests" -type d -exec rm -rf {} + 2>/dev/null || true; \
      find /app/.next/standalone/node_modules -name "__tests__" -type d -exec rm -rf {} + 2>/dev/null || true; \
    fi

# Verificar que el build se completó
RUN ls -la /app/.next/standalone 2>/dev/null || echo "⚠️  Standalone directory verification"

# ============================================
# Stage 3: Runner (Producción)
# ============================================
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Crear usuario no-root
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copiar archivos públicos
COPY --from=builder /app/public ./public

# Copiar output standalone de Next.js
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copiar script de entrada (como root primero para poder dar permisos)
COPY --from=builder /app/docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x docker-entrypoint.sh && chown nextjs:nodejs docker-entrypoint.sh

# Cambiar a usuario no-root
USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Usar script de entrada
ENTRYPOINT ["./docker-entrypoint.sh"]
