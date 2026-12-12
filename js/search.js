import { chercherFilms, installerBoutonCle } from "./api.js";
import { creerCarte } from "./cartes.js";

const formulaire = document.querySelector("#formulaire");
const champ = document.querySelector("#recherche");
const films = document.querySelector("#films");
const message = document.querySelector("#message");
const bouton = document.querySelector("#plus");
let page = 1;
let titre = "";
let delai;
let version = 0;
let ids = [];

async function afficherResultats(numero) {
    bouton.disabled = true;
    message.textContent = "Recherche en cours…";
    try {
        const donnees = await chercherFilms(titre, page);
        // Une ancienne réponse ne doit pas remplacer la recherche actuelle.
        if (numero !== version) return;
        donnees.Search.forEach(film => {
            if (!ids.includes(film.imdbID)) {
                films.appendChild(creerCarte(film));
                ids.push(film.imdbID);
            }
        });
        bouton.hidden = page * 10 >= Number(donnees.totalResults) || page >= 100 || !donnees.Search.length;
        message.textContent = ids.length ? ids.length + " film(s) affiché(s) sur " + donnees.totalResults : "Aucun film trouvé.";
        page++;
    } catch (erreur) {
        if (numero === version) message.textContent = erreur.message;
    } finally {
        if (numero === version) bouton.disabled = false;
    }
}

function nouvelleRecherche() {
    clearTimeout(delai);
    const numero = ++version;
    titre = champ.value.trim();
    page = 1;
    ids = [];
    films.textContent = "";
    bouton.hidden = true;
    bouton.disabled = false;
    if (titre.length < 2) {
        message.textContent = "Saisissez au moins deux caractères.";
        return;
    }
    message.textContent = "Recherche en cours…";
    // Petit délai pour éviter une requête réseau à chaque frappe.
    delai = setTimeout(() => afficherResultats(numero), 350);
}

champ.addEventListener("input", nouvelleRecherche);
formulaire.addEventListener("submit", evenement => {
    evenement.preventDefault();
    nouvelleRecherche();
});
bouton.addEventListener("click", () => afficherResultats(version));
installerBoutonCle(nouvelleRecherche);



