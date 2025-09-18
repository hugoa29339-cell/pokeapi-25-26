## Multi-stage Dockerfile para Node.js en Alpine
# Imagen base para build y producción ligera

# ---- Build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Instala dependencias nativas necesarias para algunos paquetes (si se necesitan)
RUN apk add --no-cache python3 make g++

# Copia package.json y package-lock.json primero para aprovechar layer cache
COPY package.json package-lock.json ./

# Usar npm ci para instalaciones reproducibles en CI/producción
RUN npm ci --only=production

# Copia el resto del código
COPY . .

# ---- Production stage ----
FROM node:20-alpine AS runtime
WORKDIR /app

# No instalar herramientas de build en runtime
ENV NODE_ENV=production

# Copiamos las dependencias instaladas desde la etapa de build
COPY --from=build /app/node_modules ./node_modules

# Copiamos la aplicación
COPY --from=build /app .

# Puerto expuesto
EXPOSE 3000

# Comando por defecto
CMD ["node", "index.js"]
