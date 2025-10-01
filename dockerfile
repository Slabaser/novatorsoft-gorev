# 1) Builder
FROM node:20-alpine AS builder
WORKDIR /app

# Yalnızca package dosyalarını kopyala ve bağımlılıkları kur
COPY package*.json ./
RUN npm ci

# Kaynak kodu kopyala ve derle
COPY . .
RUN npm run build

# 2) Runner (hafif imaj)
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Sadece prod bağımlılıklar
COPY package*.json ./
RUN npm ci --omit=dev

# Dist ve gerekli çalıştırma dosyaları
COPY --from=builder /app/dist ./dist
# (Swagger için public/statik varsa ekle)
# COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "dist/main.js"]