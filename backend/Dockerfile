FROM node:20-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts \
  && npm uninstall sharp 2>/dev/null || true

COPY . .

ENV NODE_ENV=production

EXPOSE 4000

CMD ["node", "server.js"]
