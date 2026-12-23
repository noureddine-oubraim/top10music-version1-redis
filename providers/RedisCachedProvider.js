// RedisCachedProvider : DÉCORATEUR qui met le Top 10 en cache dans REDIS (serveur séparé)
// Le cache est HORS de l'app (pas dans la RAM de Node) : il survit au redémarrage de l'app
// et peut être partagé par plusieurs conteneurs.
const IProvider = require("./IProvider");

class RedisCachedProvider extends IProvider {
  constructor(provider, redis, ttl) {            // provider : IProvider, redis : client Redis, ttl : Number (s)
    super(provider.name);                        // même nom que le provider enveloppé
    this.provider = provider;                    // IProvider : le vrai provider (Apple, Deezer...)
    this.redis = redis;                          // client Redis (injecté par container.js)
    this.ttl = ttl;                              // Number : durée de vie du cache en secondes
    this.key = `top10:${provider.name}`;         // String : clé Redis, ex "top10:Deezer"
  }

  // même méthode que l'interface -> [PROMISE] Promise<Array<Song>>
  async getTopTen() {
    if (this.redis.isReady) {                    // Redis joignable ?
      try {
        const cached = await this.redis.get(this.key); // [PROMISE] -> String | null
        if (cached) {
          console.log(`[redis] ${this.name} : HIT`);
          return JSON.parse(cached);             // texte JSON -> Array<Object>
        }
      } catch (err) {
        console.error(`[redis] lecture impossible : ${err.message}`);
      }
    }

    console.log(`[redis] ${this.name} : MISS`);
    const songs = await this.provider.getTopTen(); // [PROMISE] vrai appel à l'API

    if (this.redis.isReady) {                    // stocke en texte ; EX : Redis l'efface seul après ttl s
      this.redis.set(this.key, JSON.stringify(songs), { EX: this.ttl })
        .catch((err) => console.error(`[redis] écriture impossible : ${err.message}`));
    }
    return songs;                                // Redis en panne -> l'app marche quand même, sans cache
  }
}

module.exports = RedisCachedProvider;
