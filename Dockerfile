FROM docker.m.daocloud.io/library/node:22.23.2-bookworm AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps ./apps
COPY packages ./packages
COPY scripts ./scripts
COPY playwright.config.ts ./

RUN corepack enable
RUN corepack prepare pnpm@10.23.0 --activate
RUN pnpm install --frozen-lockfile

RUN pnpm test
RUN pnpm type-check
RUN pnpm build

FROM docker.m.daocloud.io/library/nginx:1.27-alpine

COPY --from=builder /app/apps/manager/dist /usr/share/nginx/html

EXPOSE 80