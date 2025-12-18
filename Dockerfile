# ---------- Stage 1: Build ----------
FROM node:20-alpine AS builder
WORKDIR /app
#
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
#
# ---------- Stage 2: Run ----------
FROM node:20-alpine AS runner
WORKDIR /app
#
# Only copy production dependencies
COPY package*.json ./
RUN npm ci --omit=dev
#
# Copy the built app from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY --from=builder /app/package*.json ./
#
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "start"]
