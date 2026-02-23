# ---------- Build stage ----------
FROM node:20-alpine AS build

WORKDIR /app

ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

# ---------- Production stage ----------
FROM nginx:alpine
# Eliminamos configuración default
RUN rm -rf /usr/share/nginx/html/*
# Copiamos build de React--- Copiar los archivos generados al servidor web (NGINX).-- indica entra puerto 80 entrega index.html y los archivos JS.
COPY --from=build /app/build /usr/share/nginx/html
# Exponemos puerto 80 (NGINX usa 80)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]