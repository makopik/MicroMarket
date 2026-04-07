FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
COPY shell/package*.json ./shell/
COPY product-catalog/package*.json ./product-catalog/

RUN npm install
COPY . .

RUN npm run build -w product-catalog

FROM nginx:alpine
COPY --from=build /app/product-catalog/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]