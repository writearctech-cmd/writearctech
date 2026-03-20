# Stage 1: Build the frontend
FROM node:18 AS frontend-builder
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Build the backend
FROM node:18 AS backend-builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
# Copy the built frontend from the previous stage
COPY --from=frontend-builder /app/client/build ./client/build

# Stage 3: Production image
FROM node:18-slim
WORKDIR /app
COPY --from=backend-builder /app .
EXPOSE 3000
CMD ["npm", "start"]
