# The bot server: Telegram bot + the web server that serves the phone screens.
# It holds no key that can move money, only each account's view-only keys. DATA_KEY encrypts all it keeps.
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run miniapp:build && npm prune --omit=dev
# 110 MB that no server needs: a compiler, and what Anoma's library brings along for iPhones and Android.
RUN rm -rf node_modules/typescript node_modules/@anomaorg/arm-bindings/android node_modules/@anomaorg/arm-bindings/ios node_modules/@anomaorg/arm-bindings/*.xcframework

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production PORT=8787 DATA_FILE=/data/store.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
COPY --from=build /app/src ./src
COPY --from=build /app/miniapp/dist ./miniapp/dist
COPY --from=build /app/scripts/docker-start.sh ./docker-start.sh
# Users, orders and the view-only keys live in /data: mount a volume there so they survive
# restarts and new versions. (No VOLUME line: some hosts refuse images that have one.)
RUN mkdir -p /data && chown node:node /data
EXPOSE 8787
# "Are you well?" No only when the bot stands still and a new start would help, not when Telegram is away.
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=4 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 8787) + '/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
# Starts as root only to hand a freshly mounted /data to the "node" user, then runs as that user.
ENTRYPOINT ["sh", "/app/docker-start.sh"]
CMD ["node", "--disable-warning=DEP0151", "--import", "tsx", "src/bot/main.ts"]
