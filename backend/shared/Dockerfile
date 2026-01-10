# Dockerfile para el módulo shared
FROM node:20.19.6-alpine AS builder

WORKDIR /app

# Copiar archivos de configuración
COPY package*.json ./
COPY tsconfig.json ./

# Instalar dependencias
RUN npm ci

# Copiar código fuente
COPY src ./src

# Compilar TypeScript
RUN npm run build

# Etapa de producción
FROM node:20.19.6-alpine

WORKDIR /app

# Copiar package.json y node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Este módulo se usa como dependencia local, no se ejecuta directamente
CMD ["node", "-e", "console.log('Shared module compiled successfully')"]
