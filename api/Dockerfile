# construccion
FROM node:lts
WORKDIR /api
COPY package.json .
COPY package-lock.json .
RUN npm ci
COPY src/ src/
COPY index.js .

# ejecucion
CMD ["npm", "start"]