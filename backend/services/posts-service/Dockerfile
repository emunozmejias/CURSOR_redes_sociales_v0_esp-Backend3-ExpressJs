# Dockerfile para Posts Service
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
COPY services/posts-service/package*.json ./services/posts-service/
COPY services/posts-service/tsconfig.json ./services/posts-service/

# Instalar dependencias
RUN cd services/posts-service && npm ci

# Copiar código fuente
COPY services/posts-service/src ./services/posts-service/src

# Compilar TypeScript
RUN cd services/posts-service && npm run build

# Establecer directorio de trabajo al servicio
WORKDIR /app/services/posts-service

# Exponer puerto
EXPOSE 3003

# Comando para ejecutar
CMD ["node", "dist/index.js"]
