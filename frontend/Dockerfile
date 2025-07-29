FROM node:20

WORKDIR /app

RUN rm -f /root/.npmrc

COPY package*.json ./
RUN npm install --legacy-peer-deps --registry=https://registry.npmjs.org/

COPY . .

EXPOSE 8080

CMD ["npm", "run", "dev"] 