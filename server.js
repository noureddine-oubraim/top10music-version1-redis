// server.js : reçoit les requêtes du navigateur et répond en JSON
// Ne connaît NI Apple NI Deezer : il passe uniquement par MusicService
const express = require("express");      // Function : module Express
const musicService = require("./container"); // MusicService (assemblé dans container.js)

const app = express();                   // [OBJET] Object : application Express
const PORT = 3000;                       // Number

// middleware : sert index.html, client.js, style.css
app.use(express.static("public"));

// [CALLBACK] GET /api/providers -> Array<{ id, name }> (remplit le menu du client)
app.get("/api/providers", (req, res) => res.json(musicService.getProviders()));

// [CALLBACK] appelé par Express à chaque requête ; async -> [PROMISE] Promise<void>
// req : Object (requête), res : Object (réponse Express)
app.get("/api/top10/:provider", async (req, res) => {
  const id = req.params.provider;               // String : "apple", "deezer"...
  if (!musicService.has(id)) return res.status(404).json({ error: "Provider inconnu" });

  try {
    const songs = await musicService.getTopTen(id); // [PROMISE] -> Array<Song>
    res.json(songs);                             // ENVOIE : objet JS -> JSON
  } catch (err) {                                // err : Error
    res.status(502).json({ error: err.message }); // 502 : l'API externe a échoué
  }
});

// [CALLBACK] () => ... appelé une fois, quand le serveur est prêt
app.listen(PORT, () => console.log(`Serveur sur le port ${PORT}`));
