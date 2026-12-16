FROM node:24-slim
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY packages/shared/package.json packages/shared/tsconfig.json ./packages/shared/
COPY packages/shared/src ./packages/shared/src
COPY apps/api/package.json apps/api/tsconfig.json ./apps/api/
COPY apps/api/src ./apps/api/src

RUN npm install --workspace=@diagram-hub/shared --workspace=@diagram-hub/api
RUN npm -w @diagram-hub/shared run build && npm -w @diagram-hub/api run build

ENV NODE_ENV=production
ENV PORT=4000
ENV DATA_DIR=/data
VOLUME ["/data"]
EXPOSE 4000

CMD ["node", "apps/api/dist/server.js"]
