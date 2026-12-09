// IProvider : INTERFACE commune à tous les providers (contrat : getTopTen)
// JS n'a pas de mot-clé "interface" -> classe abstraite qui impose getTopTen()
class IProvider {
  constructor(name) {                            // name : String
    // new.target : classe réellement instanciée -> interdit "new IProvider()"
    if (new.target === IProvider) {
      throw new Error("IProvider est une interface : utilisez AppleProvider ou DeezerProvider");
    }
    this.name = name;                            // String : nom affiché du provider
  }

  // méthode abstraite : chaque provider DOIT la redéfinir
  // -> [PROMISE] Promise<Array<Song>>
  async getTopTen() {
    throw new Error(`${this.constructor.name} doit implémenter getTopTen()`);
  }
}

module.exports = IProvider;
