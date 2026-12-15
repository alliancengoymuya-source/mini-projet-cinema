const URL_API = "https://www.omdbapi.com/";

function configurerCle() {
    const ancienneCle = localStorage.getItem("omdbKey") || "";
    const cle = prompt("Saisis ta clé API OMDb :", ancienneCle);

    if (cle && cle.trim() !== "") {
        localStorage.setItem("omdbKey", cle.trim());
        return true;
    }
    return false;
}

export function installerBoutonCle(relancer) {
    function changerCle() {
        if (configurerCle()) {
            relancer();
        }
    }
    document.getElementById("cle").addEventListener("click", changerCle);
}

export function verifierCle() {
    if (!localStorage.getItem("omdbKey")) {
        return configurerCle();
    }
    return true;
}

async function requete(parametres, recherche) {
    const cle = localStorage.getItem("omdbKey");
    if (!cle) {
        throw new Error("Ajoute une clé API avec le bouton Clé API.");
    }
    const url = URL_API + "?apikey=" + encodeURIComponent(cle) + parametres;
    const reponse = await fetch(url);
    const donnees = await reponse.json();

    if (donnees.Response === "False") {
        if (recherche && donnees.Error === "Movie not found!") {
            return { Search: [], totalResults: "0" };
        }
        throw new Error("Erreur OMDb : " + donnees.Error);
    }
    if (!reponse.ok) {
        throw new Error("Erreur HTTP : " + reponse.status);
    }
    return donnees;
}

export function chercherFilms(titre, page, annee = "") {
    let parametres = "&s=" + encodeURIComponent(titre) + "&type=movie&page=" + page;
    if (annee !== "") {
        parametres = parametres + "&y=" + annee;
    }
    return requete(parametres, true);
}

export function detailsFilm(id, resume) {
    return requete("&i=" + encodeURIComponent(id) + "&plot=" + resume, false);
}

export function filmParTitre(titre) {
    return requete("&t=" + encodeURIComponent(titre) + "&type=movie&plot=short", false);
}


