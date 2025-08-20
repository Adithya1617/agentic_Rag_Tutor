############################################################
# Frontend Dockerfile (Vite + React static build via Nginx)
############################################################

# 1) Build stage
FROM node:18-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Copy source
COPY . .

# Inject build-time backend URL for Vite (can be overridden via --build-arg)
ARG VITE_BACKEND_URL=http://backend:8000
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}

# Build the static site to /app/dist
RUN npm run build

# 2) Runtime stage (Nginx)
FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html

# Basic Nginx config (gzip on, serve index.html for root)
# For SPA routing, uncomment the try_files line in a custom config if needed
RUN rm -f /etc/nginx/conf.d/default.conf
RUN printf "server {\n  listen 80;\n  server_name _;\n  gzip on;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / {\n    try_files \$uri /index.html;\n  }\n}\n" > /etc/nginx/conf.d/site.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]