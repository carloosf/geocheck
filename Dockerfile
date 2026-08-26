# syntax=docker/dockerfile:1.7

# Usa uma imagem leve do Node.js
FROM node:lts AS builder

WORKDIR /app

# Copia apenas arquivos essenciais para instalar dependências
COPY package.json package-lock.json ./

RUN --mount=type=secret,id=npmrc,target=/root/.npmrc \
    --mount=type=cache,target=/root/.npm \
npm ci

# Copia o restante do código
COPY . .

# Executa o build do Next.js
RUN npm run build

# Remove dependências de desenvolvimento para manter a imagem leve
RUN npm prune --production

# Usa uma imagem final para rodar o app
FROM node:lts-alpine AS runner

WORKDIR /app
# Copia arquivos essenciais do estágio anterior
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Expondo a porta padrão do Next.js
EXPOSE 3000

# Comando de inicialização
CMD ["npm", "start"]
