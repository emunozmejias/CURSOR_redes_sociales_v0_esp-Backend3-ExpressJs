# Dockerfile para Users Service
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
COPY services/users-service/package*.json ./services/users-service/
COPY services/users-service/tsconfig.json ./services/users-service/

# Instalar dependencias
RUN cd services/users-service && npm ci

# Copiar código fuente
COPY services/users-service/src ./services/users-service/src

# Compilar TypeScript
RUN cd services/users-service && npm run build

# Establecer directorio de trabajo al servicio
WORKDIR /app/services/users-service

# Exponer puerto
EXPOSE 3004

# Comando para ejecutar
CMD ["node", "dist/index.js"]
