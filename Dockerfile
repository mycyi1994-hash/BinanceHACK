# The bot server: Telegram bot + the web server that serves the phone screens.
# It holds no key that can move money, only each account's see-only keys (encrypted with DATA_KEY).
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run miniapp:build && npm prune --omit=dev && npm install --no-save tsx

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production PORT=8787 DATA_FILE=/data/store.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
COPY --from=build /app/src ./src
COPY --from=build /app/miniapp/dist ./miniapp/dist
COPY --from=build /app/scripts/docker-start.sh ./docker-start.sh
# Users, orders and the encrypted see-only keys live in /data: mount a volume there so they
# survive restarts and new versions. (No VOLUME line: some hosts refuse images that have one.)
RUN mkdir -p /data && chown node:node /data
EXPOSE 8787
# Starts as root only to hand a freshly mounted /data to the "node" user, then runs as that user.
ENTRYPOINT ["sh", "/app/docker-start.sh"]
CMD ["node", "--import", "tsx", "src/bot/main.ts"]
