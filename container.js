// container.js : POINT D'ASSEMBLAGE (seul fichier qui connaît les classes concrètes)
// Crée les providers et les INJECTE dans MusicService.
// Ajouter un provider (ex : Spotify) = créer sa classe + ajouter 1 ligne ici.
const MusicService = require("./services/MusicService");
const AppleProvider = require("./providers/AppleProvider");
const DeezerProvider = require("./providers/DeezerProvider");

// injection de dépendances : on passe les providers au constructeur
const musicService = new MusicService({
  apple: new AppleProvider(),                    // AppleProvider (implémente IProvider)
  deezer: new DeezerProvider(),                  // DeezerProvider (implémente IProvider)
});

module.exports = musicService;                   // MusicService prêt à l'emploi
