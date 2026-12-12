 const URL_API = "https://www.omdbapi.com/";
let cleDemandee = false;

// La clé est mémorisée dans ce navigateur, pas dans le dépôt Git.
export function configurerCle() {
    cleDemandee = true;
    const cle = prompt("Saisis ta clé API OMDb :", localStorage.getItem("omdbKey") || "");
    if (cle && cle.trim()) {
        localStorage.setItem("omdbKey", cle.trim());
        return true;
    }
    return false;
}

export function installerBoutonCle(relancer) {
    document.querySelector("#cle").addEventListener("click", () => {
        if (configurerCle()) relancer();
    });
}

async function requete(parametres) {
    if (!localStorage.getItem("omdbKey") && !cleDemandee) configurerCle();
    const cle = localStorage.getItem("omdbKey");
    if (!cle) throw new Error("Ajoute une clé API avec le bouton Clé API.");

    const url = new URL(URL_API);
    url.search = new URLSearchParams({ apikey: cle, ...parametres });
    const reponse = await fetch(url);
    if (!reponse.ok) throw new Error("Erreur HTTP : " + reponse.status);
    const donnees = await reponse.json();
    if (donnees.Response === "False") {
        // Aucun résultat n'est pas une panne réseau.
        if (parametres.s && donnees.Error === "Movie not found!") {
            return { Search: [], totalResults: "0" };
        }
        throw new Error(donnees.Error || "Erreur OMDb");
    }
    return donnees;
}

export function chercherFilms(titre, page = 1, annee = "") {
    const parametres = { s: titre, type: "movie", page: page };
    if (annee) parametres.y = annee;
    return requete(parametres);
}

export function detailsFilm(id, resume = "full") {
    return requete({ i: id, type: "movie", plot: resume });
}

export function filmParTitre(titre, annee) {
    return requete({ t: titre, y: annee, type: "movie", plot: "short" });
}


