FROM node:20-alpine

WORKDIR /app

RUN rm -f /root/.npmrc

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8080

CMD ["npm", "run", "dev"] 