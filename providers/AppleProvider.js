// AppleProvider : récupère le Top 10 chez Apple et le convertit en Song
const IProvider = require("./IProvider");         // interface commune
const Song = require("./Song");                   // classe modèle

class AppleProvider extends IProvider {          // implémente l'interface IProvider
  constructor() {
    super("Apple Music");                        // appelle le constructeur parent -> this.name
    this.url =                                   // String : URL de l'API Apple
      "http://ax.itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=10/json";
  }

  // override de getTopTen() -> [PROMISE] Promise<Array<Song>>
  async getTopTen() {
    const response = await fetch(this.url);      // [PROMISE] -> Response
    if (!response.ok) throw new Error(`Apple : HTTP ${response.status}`); // ok : Boolean, status : Number
    const data = await response.json();          // [PROMISE] LIT : JSON -> Object

    // data.feed.entry : Array<Object> (chansons au format Apple)
    // [CALLBACK] (s, i) => ... appelé par map pour chaque chanson
    //   s : Object (une chanson), i : Number (index 0..9)
    return data.feed.entry.map(
      (s, i) =>
        new Song({                               // [OBJET] littéral -> Song
          rang: i + 1,                           // Number
          image: s["im:image"][2].label,         // String (URL) ; crochets car la clé contient ":"
          titre: s["im:name"].label,             // String
          artiste: s["im:artist"].label,         // String
          prix: s["im:price"].label,             // String
        })
    );                                           // -> Array<Song>
  }
}

module.exports = AppleProvider;                  // exporte la classe
