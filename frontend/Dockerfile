# Build stage
FROM node:lts-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Build the application
RUN npm run build

# Production stage with nginx
FROM nginx:alpine

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Set working directory
WORKDIR /app

# Copy the built application from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port for the frontend
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
