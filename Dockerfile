FROM node:18-alpine

# 安裝常見工具（bash, nc）
RUN apk add --no-cache bash netcat-openbsd

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
