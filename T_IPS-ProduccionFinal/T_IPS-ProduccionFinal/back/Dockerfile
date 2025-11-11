# Dockerfile para Backend con Bun
# Etapa 1: Builder
FROM oven/bun:1 AS builder

WORKDIR /app

# Copiar archivos de configuración de dependencias
COPY package.json bun.lockb ./

# Instalar dependencias
RUN bun install --frozen-lockfile

# Copiar el resto del código
COPY . .

# Generar cliente de Prisma
RUN bunx prisma generate

# Construir la aplicación
RUN bun run build

# Etapa 2: Runner (producción)
FROM oven/bun:1-slim

WORKDIR /app

# Instalar OpenSSL para Prisma
RUN apt-get update -y && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Copiar archivos necesarios desde el builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/prisma ./prisma

# Crear usuario no root para seguridad
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 bunuser && \
    chown -R bunuser:nodejs /app

USER bunuser

# Exponer puerto
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD bun run -e 'fetch("http://localhost:3000/").then(r => r.ok ? process.exit(0) : process.exit(1)).catch(() => process.exit(1))'

# Comando de inicio
CMD ["sh", "-c", "bunx prisma migrate deploy && bun run start"]
