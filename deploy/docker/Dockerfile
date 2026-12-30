# Site web CGF Gestion — Angular Fuse → Nginx (modèle Rapprochement frontend)
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY .npmrc* ./
RUN npm ci
COPY . .

ARG APP_NAME=fuse
ARG CONFIGURATION=production
ARG BUILD_ID=dev
RUN echo "BUILD_ID=${BUILD_ID}" > /tmp/build-id

RUN npm run build -- --configuration=${CONFIGURATION} --project=${APP_NAME}

FROM nginx:1.30.6-alpine-slim AS runtime
ARG APP_NAME=fuse
COPY deploy/docker/nginx-main.conf /etc/nginx/nginx.conf
COPY deploy/docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/${APP_NAME}/browser /usr/share/nginx/html
EXPOSE 8080
USER nginx
CMD ["/bin/sh", "-c", "mkdir -p /tmp/nginx/client_temp /tmp/nginx/proxy_temp /tmp/nginx/fastcgi_temp /tmp/nginx/uwsgi_temp /tmp/nginx/scgi_temp && exec nginx -g 'daemon off;'"]
