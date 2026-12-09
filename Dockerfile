# FROM : image de base -> Node.js 20 sur Alpine Linux (image légère)
FROM node:20-alpine

# WORKDIR : dossier de travail dans le conteneur (créé s'il n'existe pas)
# toutes les commandes suivantes s'exécutent dans /app
WORKDIR /app

# COPY : copie package.json et package-lock.json (s'il existe) dans /app
# copiés en premier pour profiter du cache Docker : si les dépendances
# ne changent pas, l'étape "npm install" n'est pas refaite
COPY package*.json ./

# RUN : exécuté pendant la construction de l'image (docker build)
# installe les dépendances (express) dans /app/node_modules
RUN npm install

# COPY : copie le reste du projet (server.js...) dans /app
# les fichiers listés dans .dockerignore sont exclus
COPY . .

# EXPOSE : indique que l'application écoute sur le port 3000 (documentation)
# il faut quand même publier le port au lancement : docker run -p 3000:3000
EXPOSE 3000

# CMD : commande lancée au démarrage du conteneur (docker run)
# "npm start" exécute le script "start" de package.json -> node server.js
CMD ["npm", "start"]
