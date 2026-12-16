# construccion
FROM node:lts-slim
WORKDIR /api
COPY package.json .
COPY package-lock.json .
RUN npm ci
COPY src/ src/
COPY index.js .

# ejecucion
CMD ["npm", "start"]