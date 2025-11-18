FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --silent || npm install
COPY . .
RUN npm run build

FROM nginx:stable-alpine

# ⚠️ ESTA LÍNEA ES CRÍTICA
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]