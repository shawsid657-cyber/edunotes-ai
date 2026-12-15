# EduNotes AI - production image for Render, Railway and other Docker hosts.
FROM node:24-bookworm-slim

ENV NODE_ENV=production
WORKDIR /app

# Install only what the server needs at run time.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# App code. The data folder holds the SQLite file and must be a persistent disk.
COPY server.js ./
COPY src ./src
COPY assets ./assets
COPY public ./public
COPY scripts ./scripts
COPY db ./db

RUN mkdir -p data

# The host sets PORT. The server listens on 0.0.0.0.
EXPOSE 3000
CMD ["node", "server.js"]
