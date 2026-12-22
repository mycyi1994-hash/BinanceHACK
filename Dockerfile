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
# Users, orders and the encrypted see-only keys live here: mount a volume so they survive restarts.
RUN mkdir -p /data && chown node:node /data
VOLUME /data
EXPOSE 8787
USER node
CMD ["node", "--import", "tsx", "src/bot/main.ts"]
