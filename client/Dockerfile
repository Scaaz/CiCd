FROM node:24-alpine as builder
WORKDIR /home/node/app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY ./ ./

RUN npm run build

FROM nginx:stable-alpine
COPY --from=builder /home/node/app/dist /usr/share/nginx/html
COPY --from=builder /home/node/app/nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

ENTRYPOINT [ "nginx", "-g", "daemon off;" ]
