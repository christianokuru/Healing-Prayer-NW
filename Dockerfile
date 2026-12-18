# The website image (Next.js), built in stages so the final image holds only
# the standalone server and its files: no source code or dev dependencies.

FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

FROM node:24-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Baked into the pages at build time: the ministry's email, shown to visitors, and the
# site's public address (canonical links, sitemap, link previews). Both from .env.
ARG NEXT_PUBLIC_CONTACT_EMAIL
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_API_MODE=live \
    NEXT_TELEMETRY_DISABLED=1
RUN case "$NEXT_PUBLIC_CONTACT_EMAIL" in ""|*@example.com) \
      echo "Set NEXT_PUBLIC_CONTACT_EMAIL in .env to the real contact email" && exit 1;; esac \
 && test -n "$NEXT_PUBLIC_SITE_URL" || (echo "Set NEXT_PUBLIC_SITE_URL in .env" && exit 1)
RUN npm run build

FROM node:24-slim AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s --start-period=20s --retries=5 \
    CMD ["node", "-e", "fetch('http://localhost:3000/privacy').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["node", "server.js"]
