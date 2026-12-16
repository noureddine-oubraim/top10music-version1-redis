// MusicController : reçoit la requête HTTP (req), appelle MusicService, renvoie la réponse (res)
// Ne connaît que MusicService (injecté par container.js), jamais Apple ou Deezer.
class MusicController {
  constructor(musicService) {   // musicService : MusicService (injecté)
    this.musicService = musicService;
  }

  // GET /api/providers -> JSON Array<{ id, name }>
  getProviders(req, res) {                       // req, res : Request, Response (Express)
    res.json(this.musicService.getProviders());
  }

  // GET /api/top10/:provider -> [PROMISE] Promise<void>
  async getTopTen(req, res) {
    const id = req.params.provider;              // String : "apple", "deezer"...
    if (!this.musicService.has(id)) return res.status(404).json({ error: "Provider inconnu" });

    try {
      const songs = await this.musicService.getTopTen(id); // [PROMISE] -> Array<Song>
      res.json(songs);                           // ENVOIE : objet JS -> JSON
    } catch (err) {                              // err : Error
      res.status(502).json({ error: err.message }); // 502 : l'API externe a échoué
    }
  }
}

module.exports = MusicController;
