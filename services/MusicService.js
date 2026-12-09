// MusicService : couche entre le serveur et les providers
// FAIBLEMENT COUPLÉ : ne connaît QUE l'interface IProvider, jamais Apple ou Deezer.
// Les providers lui sont DONNÉS de l'extérieur (injection de dépendances).
const IProvider = require("../providers/IProvider");

class MusicService {
  // providers : Object<String, IProvider> injecté (ex : { apple: ..., deezer: ... })
  constructor(providers) {
    // vérifie le contrat : chaque objet reçu doit implémenter IProvider
    for (const [id, provider] of Object.entries(providers)) {
      if (!(provider instanceof IProvider)) {
        throw new Error(`"${id}" n'implémente pas IProvider`);
      }
    }
    this.providers = providers;                  // [OBJET] Object<String, IProvider>
  }

  // -> Array<{ id: String, name: String }> : liste pour le menu du client
  getProviders() {
    return Object.entries(this.providers).map(([id, p]) => ({ id, name: p.name }));
  }

  // -> Boolean : ce provider existe-t-il ? (hasOwn : ignore les clés héritées)
  has(id) {
    return Object.hasOwn(this.providers, id);
  }

  // -> [PROMISE] Promise<Array<Song>> ; polymorphisme : même appel pour tous
  async getTopTen(id) {
    return this.providers[id].getTopTen();
  }
}

module.exports = MusicService;
