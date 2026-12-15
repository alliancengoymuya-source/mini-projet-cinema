import { filmParTitre, chercherFilms, detailsFilm, installerBoutonCle, verifierCle } from "./api.js";
import { creerCarte } from "./cartes.js";

const films = document.getElementById("films");
const message = document.getElementById("message");
const boutonPlus = document.getElementById("plus");
const boutonCle = document.getElementById("cle");

const tendances = ["Dune: Part Two", "Inside Out 2", "Deadpool & Wolverine"];
let identifiants = [];
let page = 1;

function ajouterFilm(film) {
    if (!identifiants.includes(film.imdbID)) {
        films.appendChild(creerCarte(film, true));
        identifiants.push(film.imdbID);
    }
}

async function chargerTendances() {
    films.textContent = "";
    identifiants = [];
    page = 1;
    boutonPlus.hidden = true;
    boutonCle.disabled = true;
    message.textContent = "Chargement des films…";
    let erreurFilm = "";

    for (let i = 0; i < tendances.length; i++) {
        try {
            const film = await filmParTitre(tendances[i]);
            ajouterFilm(film);
        } catch (erreur) {
            erreurFilm = erreur.message;
        }
    }
    message.textContent = erreurFilm;
    boutonPlus.hidden = false;
    boutonPlus.disabled = false;
    boutonCle.disabled = false;
}

async function chargerPlus() {
    boutonPlus.disabled = true;
    boutonCle.disabled = true;
    message.textContent = "Chargement des films…";
    try {
    
        const donnees = await chercherFilms("the", page, "2024");
        for (let i = 0; i < donnees.Search.length; i++) {
            let film = donnees.Search[i];
            if (!identifiants.includes(film.imdbID)) {
                try {
                    film = await detailsFilm(film.imdbID, "short");
                } catch (erreur) {
                
                }
                ajouterFilm(film);
            }
        }
        if (page * 10 >= Number(donnees.totalResults) || page >= 100) {
            boutonPlus.hidden = true;
            message.textContent = "Tous les résultats de cette sélection sont affichés.";
        } else {
            message.textContent = "";
        }
        page++;
    } catch (erreur) {
        message.textContent = erreur.message;
    }
    boutonPlus.disabled = false;
    boutonCle.disabled = false;
}

boutonPlus.addEventListener("click", chargerPlus);
installerBoutonCle(chargerTendances);
if (verifierCle()) {
    chargerTendances();
} else {
    message.textContent = "Ajoute ta clé API pour afficher les films.";
}

