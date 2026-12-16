// server.js : démarre Express et relie chaque route au MusicController
// Ne connaît NI MusicService NI Apple NI Deezer
const express = require("express");      // Function : module Express
const musicController = require("./container"); // MusicController (assemblé dans container.js)

const app = express();                   // [OBJET] Object : application Express
const PORT = 3000;                       // Number

// middleware : sert index.html, client.js, style.css
app.use(express.static("public"));

// routes -> contrôleur ; [CALLBACK] (req, res) => ... appelé par Express à chaque requête
app.get("/api/providers", (req, res) => musicController.getProviders(req, res));
app.get("/api/top10/:provider", (req, res) => musicController.getTopTen(req, res));

// [CALLBACK] () => ... appelé une fois, quand le serveur est prêt
app.listen(PORT, () => console.log(`Serveur sur le port ${PORT}`));
