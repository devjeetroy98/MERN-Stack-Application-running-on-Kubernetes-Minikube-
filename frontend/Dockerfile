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

# Production stage
FROM node:lts-alpine

# Install a simple HTTP server to serve the built files
RUN npm install -g serve

# Set working directory
WORKDIR /app

# Copy the built application from builder stage
COPY --from=builder /app/dist /app/dist

# Expose port for the frontend
EXPOSE 5173

# Start the HTTP server
CMD ["serve", "-s", "dist", "-l", "5173"]
