# Install dependencies only when needed
FROM node:26-alpine AS base
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
# Keep in step with "packageManager" in package.json
RUN npm install -g pnpm@12.26.0

FROM base AS deps
WORKDIR /app
COPY ./package.json ./pnpm-lock.yaml ./pnpm-workspace.yaml ./
COPY ./patches ./patches
RUN pnpm i --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY ./ .
# prisma.config.ts requires DATABASE_URL to be set; `prisma generate` never connects to it
RUN DATABASE_URL=postgresql://build:build@127.0.0.1:5432/build pnpm build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json /app/pnpm-lock.yaml ./
ADD prisma ./prisma

ENV NODE_ENV production
ENV PORT 8080
EXPOSE 8080

CMD ["node", "dist/index.js"]
