ARG NODE_VERSION=26.15.0
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY .nvmrc .nvmrc
COPY scripts/ensure-node.mjs ./scripts/ensure-node.mjs

RUN npm ci --only=production && npm cache clean --force

FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app

ENV DOCKER_BUILD=1
ENV NODE_ENV=production

COPY package.json package-lock.json ./
COPY .nvmrc .nvmrc
COPY scripts/ensure-node.mjs ./scripts/ensure-node.mjs

RUN npm ci --include=dev

COPY . .

RUN npm run build

FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

CMD ["node", "server.js"]
