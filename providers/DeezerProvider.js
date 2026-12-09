// DeezerProvider : récupère le Top 10 chez Deezer (API gratuite, sans token)
const IProvider = require("./IProvider");         // interface commune
const Song = require("./Song");                   // classe modèle

class DeezerProvider extends IProvider {         // implémente l'interface IProvider
  constructor() {
    super("Deezer");                             // -> this.name
    this.url = "https://api.deezer.com/chart/0/tracks?limit=10"; // String ; chart/0 = mondial
  }

  // override de getTopTen() -> [PROMISE] Promise<Array<Song>>
  async getTopTen() {
    const response = await fetch(this.url);      // [PROMISE] -> Response
    if (!response.ok) throw new Error(`Deezer : HTTP ${response.status}`);
    const data = await response.json();          // [PROMISE] LIT : JSON -> Object { data: Array }

    if (data.error) throw new Error(`Deezer : ${data.error.message}`); // erreur possible même avec 200

    // data.data : Array<Object> (titres au format Deezer)
    // [CALLBACK] (t, i) => ... appelé par map ; t : Object, i : Number
    return data.data.map(
      (t, i) =>
        new Song({                               // [OBJET] littéral -> Song
          rang: i + 1,                           // Number
          image: t.album.cover_big,              // String (URL pochette 500x500)
          titre: t.title,                        // String
          artiste: t.artist.name,                // String
          prix: "—",                             // String : streaming, pas de prix
        })
    );                                           // -> Array<Song>
  }
}

module.exports = DeezerProvider;
