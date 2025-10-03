FROM node:20-alpine as deps
WORKDIR /app
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./
RUN npm ci || npm install

FROM deps as build
WORKDIR /app
COPY . .
RUN npm run build || npx next build

FROM node:20-alpine as runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app .
EXPOSE 3002
CMD ["npm", "run", "start"]


