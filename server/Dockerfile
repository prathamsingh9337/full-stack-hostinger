FROM node:22-alpine
ENV NODE_ENV=production
ENV PORT=4000
WORKDIR /app

# Install only production deps
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copy source
COPY . .

# Ensure the app listens on 0.0.0.0:4000 inside the container
EXPOSE 4000

# Start the server (use your start script or entry file)
CMD ["npm", "start"]
# If you don’t have a start script, use:
# CMD ["node", "index.js"]