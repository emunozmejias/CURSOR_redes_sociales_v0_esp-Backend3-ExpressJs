# Dockerfile para Auth Service
FROM node:20.19.6-alpine

# Instalar wget para healthchecks
RUN apk add --no-cache wget

WORKDIR /app

# Copiar y construir módulo shared primero
COPY shared/package*.json ./shared/
COPY shared/tsconfig.json ./shared/
COPY shared/src ./shared/src
RUN cd shared && npm ci && npm run build

# Copiar archivos de configuración del servicio
COPY services/auth-service/package*.json ./services/auth-service/
COPY services/auth-service/tsconfig.json ./services/auth-service/

# Instalar dependencias
RUN cd services/auth-service && npm ci

# Copiar código fuente
COPY services/auth-service/src ./services/auth-service/src

# Compilar TypeScript
RUN cd services/auth-service && npm run build

# Establecer directorio de trabajo al servicio
WORKDIR /app/services/auth-service

# Exponer puerto
EXPOSE 3002

# Comando para ejecutar
CMD ["node", "dist/index.js"]
