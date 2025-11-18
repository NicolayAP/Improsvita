FROM node:18-alpine as build
WORKDIR /app

COPY package.json package-lock.json ./

# Instalar dependencias de forma robusta
RUN npm ci || npm install --legacy-peer-deps

# Copiar el resto del proyecto
COPY . .

# Asegurar permisos ejecutables para react-scripts
RUN chmod +x node_modules/.bin/* || true

RUN npm run build


FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
