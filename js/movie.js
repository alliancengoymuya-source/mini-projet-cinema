import { detailsFilm, installerBoutonCle, verifierCle } from "./api.js";
import { afficherPoster, valeur } from "./cartes.js";

const message = document.getElementById("message");
const details = document.getElementById("details");
const boutonCle = document.getElementById("cle");

function formaterDate(date) {
    if (!date || date === "N/A") {
        return "Non disponible";
    }
    const objetDate = new Date(date);
    if (Number.isNaN(objetDate.getTime())) {
        return "Non disponible";
    }
    return objetDate.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
}

function afficherNotes(film) {
    const notes = document.getElementById("notes");
    notes.textContent = "";
    const liste = film.Ratings || [];
    if (liste.length === 0) {
        const element = document.createElement("li");
        element.textContent = "Non disponible";
        notes.appendChild(element);
    } else {
        for (let i = 0; i < liste.length; i++) {
            const element = document.createElement("li");
            element.textContent = liste[i].Source + " : " + liste[i].Value;
            notes.appendChild(element);
        }
    }
}

async function afficherFilm() {
    const parametres = new URLSearchParams(window.location.search);
    const id = parametres.get("id");
    details.hidden = true;
    if (!id) {
        message.textContent = "Aucun film sélectionné. Retourne à la recherche.";
        return;
    }
    boutonCle.disabled = true;
    message.textContent = "Chargement du film…";
    try {
        const film = await detailsFilm(id, "full");
        document.title = film.Title + " | CinéVillage";
        afficherPoster(document.getElementById("poster"), film);
        document.getElementById("titre").textContent = valeur(film.Title);
        document.getElementById("annee").textContent = valeur(film.Year);
        document.getElementById("resume").textContent = valeur(film.Plot);
        document.getElementById("genre").textContent = valeur(film.Genre);
        document.getElementById("acteurs").textContent = valeur(film.Actors);
        document.getElementById("dvd").textContent = formaterDate(film.DVD);
        afficherNotes(film);
        details.hidden = false;
        message.textContent = "";
    } catch (erreur) {
        message.textContent = erreur.message;
    }
    boutonCle.disabled = false;
}

installerBoutonCle(afficherFilm);
if (verifierCle()) {
    afficherFilm();
} else {
    message.textContent = "Ajoute ta clé API pour afficher le film.";
}



