// client.js : s'exécute dans le NAVIGATEUR ; appelle le serveur et remplit le tableau

// $ : fonction fléchée (String -> Element | null) ; raccourci de querySelector
const $ = (selector) => document.querySelector(selector);

const btnTop10 = $("#btn-top10");                // HTMLButtonElement
const statusEl = $("#top10-status");             // HTMLParagraphElement ("status" est déjà pris par window)
const table = $("#top10");                       // HTMLTableElement
const tbody = table.querySelector("tbody");      // HTMLTableSectionElement

// cell : (String | Number | Node) -> HTMLTableCellElement (<td>)
const cell = (content) => {
  const td = document.createElement("td");       // HTMLTableCellElement
  if (content instanceof Node) td.append(content); // élément (ex : <img>)
  else td.textContent = content;                 // texte brut : pas d'injection HTML
  return td;
};

// loadTop10 : fonction fléchée async -> [PROMISE] Promise<void>
const loadTop10 = async () => {
  btnTop10.disabled = true;                      // Boolean : évite les doubles clics
  statusEl.textContent = "Chargement...";
  try {
    const provider = $("#provider").value;       // String : "apple" ou "deezer"
    const res = await fetch(`/api/top10/${provider}`); // [PROMISE] -> Response (de fetch, pas d'Express)
    const data = await res.json();               // [PROMISE] LIT : JSON -> Array<Song> (ou { error })
    if (!res.ok) throw new Error(data.error);

    // [CALLBACK] (song) => ... appelé par map pour chaque chanson ; song : Object
    // ... (spread) : Array<tr> -> arguments séparés
    tbody.replaceChildren(
      ...data.map((song) => {
        const img = document.createElement("img"); // HTMLImageElement
        img.src = song.image;                    // String (URL)
        img.alt = song.titre;                    // String
        img.loading = "lazy";                    // charge l'image seulement si visible

        const tr = document.createElement("tr"); // HTMLTableRowElement
        tr.append(cell(song.rang), cell(img), cell(song.titre), cell(song.artiste), cell(song.prix));
        return tr;
      })
    );

    table.hidden = false;                        // Boolean : affiche le tableau
    statusEl.textContent = "";
  } catch (err) {                                // err : Error
    statusEl.textContent = `Erreur : ${err.message}`;
  } finally {                                    // exécuté dans tous les cas
    btnTop10.disabled = false;
  }
};

// loadProviders : remplit le menu depuis le serveur -> [PROMISE] Promise<void>
// le client ne connaît pas la liste des providers à l'avance (faible couplage)
const loadProviders = async () => {
  try {
    const res = await fetch("/api/providers");   // [PROMISE] -> Response
    const providers = await res.json();          // Array<{ id: String, name: String }>
    // [CALLBACK] (p) => new Option(...) : crée une <option> par provider
    $("#provider").replaceChildren(...providers.map((p) => new Option(p.name, p.id)));
  } catch {
    statusEl.textContent = "Impossible de charger la liste des providers";
  }
};

// [CALLBACK] loadTop10 (sans parenthèses) : appelée à chaque clic
btnTop10.addEventListener("click", loadTop10);
loadProviders();                                 // au chargement de la page
