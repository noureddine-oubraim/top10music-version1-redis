// Song : classe "modèle" -> le format COMMUN renvoyé par tous les providers
// Grâce à elle, le client n'a pas besoin de savoir d'où viennent les chansons.
class Song {
  // constructor : appelé par "new Song({...})"
  // { rang, image, ... } : déstructuration -> on extrait les champs de l'objet reçu
  constructor({ rang, image, titre, artiste, prix }) {
    this.rang = rang;       // Number
    this.image = image;     // String (URL)
    this.titre = titre;     // String
    this.artiste = artiste; // String
    this.prix = prix;       // String
  }
}

// module.exports : rend la classe utilisable avec require("./Song")
module.exports = Song;
