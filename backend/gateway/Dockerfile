# Dockerfile para API Gateway
FROM node:20.19.6-alpine

WORKDIR /app

# Copiar y construir módulo shared primero
COPY shared/package*.json ./shared/
COPY shared/tsconfig.json ./shared/
COPY shared/src ./shared/src
RUN cd shared && npm ci && npm run build

# Copiar archivos de configuración del gateway
COPY gateway/package*.json ./gateway/
COPY gateway/tsconfig.json ./gateway/

# Instalar dependencias del gateway
RUN cd gateway && npm ci

# Copiar código fuente del gateway
COPY gateway/src ./gateway/src

# Compilar TypeScript del gateway
RUN cd gateway && npm run build

# Establecer directorio de trabajo al gateway
WORKDIR /app/gateway

# Exponer puerto
EXPOSE 3001

# Comando para ejecutar
CMD ["node", "dist/index.js"]
