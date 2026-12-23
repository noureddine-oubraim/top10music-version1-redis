// container.js : POINT D'ASSEMBLAGE (seul fichier qui connaît les classes concrètes)
// Crée les providers (enveloppés dans un cache Redis) -> les INJECTE dans MusicService -> l'INJECTE dans MusicController.
// Ajouter un provider (ex : Spotify) = créer sa classe + ajouter 1 ligne ici.
const { createClient } = require("redis");
const MusicController = require("./controllers/MusicController");
const MusicService = require("./services/MusicService");
const RedisCachedProvider = require("./providers/RedisCachedProvider");
const AppleProvider = require("./providers/AppleProvider");
const DeezerProvider = require("./providers/DeezerProvider");

// client Redis : adresse lue dans la variable d'environnement REDIS_URL (donnée par "docker run -e")
const redis = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
  socket: { reconnectStrategy: (n) => Math.min(n * 500, 5000) }, // réessaie toutes les 0,5 à 5 s
});
redis.on("ready", () => console.log("[redis] connecté"));
redis.on("error", (err) => console.error(`[redis] ${err.message || err.code}`)); // évite le crash si Redis est absent
redis.connect().catch(() => {});                 // [PROMISE] connexion en arrière-plan

const MIN = 60;                                  // Number : 1 minute en secondes (unité de Redis)

// injection de dépendances : chaque provider est DÉCORÉ par un cache Redis (TTL propre à la source)
const musicService = new MusicService({
  apple: new RedisCachedProvider(new AppleProvider(), redis, 10 * MIN),   // cache 10 min
  deezer: new RedisCachedProvider(new DeezerProvider(), redis, 5 * MIN),  // cache 5 min
});

const musicController = new MusicController(musicService); // MusicService injecté

module.exports = musicController;                // MusicController prêt à l'emploi
