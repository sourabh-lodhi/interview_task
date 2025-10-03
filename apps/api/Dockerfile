FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./
RUN npm ci || npm install
COPY tsconfig.json ./tsconfig.json
COPY src ./src
RUN npx nest build || npx tsc -p tsconfig.json
EXPOSE 3003
CMD ["node", "dist/main.js"]


