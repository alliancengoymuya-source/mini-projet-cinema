 import { filmParTitre, chercherFilms, detailsFilm, installerBoutonCle } from "./api.js";
import { creerCarte } from "./cartes.js";

const films = document.querySelector("#films");
const message = document.querySelector("#message");
const bouton = document.querySelector("#plus");
const tendances = ["Dune: Part Two", "Inside Out 2", "Deadpool & Wolverine"];
let ids = [];
let page = 1;
let version = 0;

function ajouterFilm(film) {
    if (!ids.includes(film.imdbID)) {
        films.appendChild(creerCarte(film, true));
        ids.push(film.imdbID);
    }
}

async function accueil() {
    const numero = ++version;
    ids = [];
    page = 1;
    films.textContent = "";
    bouton.hidden = true;
    bouton.disabled = true;
    message.textContent = "Chargement des films…";
    try {
        const resultats = await Promise.all(tendances.map(titre => filmParTitre(titre, "2024")));
        if (numero !== version) return;
        resultats.forEach(ajouterFilm);
        message.textContent = "";
        bouton.hidden = false;
    } catch (erreur) {
        if (numero === version) message.textContent = erreur.message;
    } finally {
        if (numero === version) bouton.disabled = false;
    }
}

async function chargerPlus() {
    const numero = version;
    bouton.disabled = true;
    message.textContent = "Chargement de films supplémentaires…";
    try {
        // OMDb demande un titre pour une recherche. "the" est un terme de sélection.
        const donnees = await chercherFilms("the", page, "2024");
        if (numero !== version) return;
        const nouveaux = donnees.Search.filter(film => !ids.includes(film.imdbID));
        const resultats = await Promise.all(nouveaux.map(async film => {
            try { return await detailsFilm(film.imdbID, "short"); }
            catch { return film; }
        }));
        if (numero !== version) return;
        resultats.forEach(ajouterFilm);
        const fin = page * 10 >= Number(donnees.totalResults) || page >= 100 || !donnees.Search.length;
        page++;
        bouton.hidden = fin;
        message.textContent = fin ? "Tous les résultats de cette sélection sont affichés." :
            resultats.length ? "" : "Aucun nouveau film sur cette page. Tu peux continuer.";
    } catch (erreur) {
        if (numero === version) message.textContent = erreur.message;
    } finally {
        if (numero === version) bouton.disabled = false;
    }
}

bouton.addEventListener("click", chargerPlus);
installerBoutonCle(accueil);
accueil();

