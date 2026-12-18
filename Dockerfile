# syntax=docker/dockerfile:1

# ---- build stage ---------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

RUN npm install -g pnpm@12.9.1

# install dependencies in their own layer so it is cached across source edits
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir=/pnpm/store

COPY . .
RUN pnpm build

# ---- runtime stage -------------------------------------------------------
# Static-web-server only: no shell, no Node toolchain, no package manager from
# the build stage in the final image.
FROM joseluisq/static-web-server:2

LABEL org.opencontainers.image.source="https://github.com/Open-Software-Studio/website" \
      org.opencontainers.image.title="opensoftware.studio" \
      org.opencontainers.image.description="opensoftware.studio — the Open Software Studio website"

ENV SERVER_ROOT=/public \
    SERVER_PORT=80 \
    SERVER_COMPRESSION=true \
    SERVER_COMPRESSION_LEVEL=default

COPY --from=build /app/dist /public

EXPOSE 80
