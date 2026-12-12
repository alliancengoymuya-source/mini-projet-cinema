import { detailsFilm, installerBoutonCle } from "./api.js";
import { afficherPoster, valeur } from "./cartes.js";

const message = document.querySelector("#message");
const details = document.querySelector("#details");
let version = 0;

function formaterDate(date) {
    if (!date || date === "N/A") return "Non disponible";
    const objetDate = new Date(date);
    if (Number.isNaN(objetDate.getTime())) return "Non disponible";
    return objetDate.toLocaleDateString("fr-FR", {
        day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC"
    });
}

async function afficherFilm() {
    const numero = ++version;
    details.hidden = true;
    const parametres = new URLSearchParams(window.location.search);
    const id = parametres.get("id");
    if (!id) {
        message.textContent = "Aucun film sélectionné. Retourne à la recherche.";
        return;
    }
    message.textContent = "Chargement du film…";
    try {
        const film = await detailsFilm(id, "full");
        if (numero !== version) return;
        document.title = film.Title + " | CinéVillage";
        afficherPoster(document.querySelector("#poster"), film);
        document.querySelector("#titre").textContent = valeur(film.Title);
        document.querySelector("#annee").textContent = valeur(film.Year);
        document.querySelector("#resume").textContent = valeur(film.Plot);
        document.querySelector("#genre").textContent = valeur(film.Genre);
        document.querySelector("#acteurs").textContent = valeur(film.Actors);
        document.querySelector("#dvd").textContent = formaterDate(film.DVD);
        const notes = document.querySelector("#notes");
        notes.textContent = "";
        const liste = film.Ratings || [];
        if (liste.length) {
            liste.forEach(note => {
                const element = document.createElement("li");
                element.textContent = note.Source + " : " + note.Value;
                notes.appendChild(element);
            });
        } else {
            const element = document.createElement("li");
            element.textContent = "Non disponible";
            notes.appendChild(element);
        }
        details.hidden = false;
        message.textContent = "";
    } catch (erreur) {
        if (numero === version) message.textContent = erreur.message;
    }
}

installerBoutonCle(afficherFilm);
afficherFilm();

