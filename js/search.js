import { chercherFilms, installerBoutonCle, verifierCle } from "./api.js";
import { creerCarte } from "./cartes.js";

const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("recherche");
const films = document.getElementById("films");
const message = document.getElementById("message");
const boutonPlus = document.getElementById("plus");
let page = 1;
let titreRecherche = "";
let delai;
let numeroRecherche = 0;
let identifiants = [];

async function afficherResultats(numero) {
  boutonPlus.disabled = true;
  message.textContent = "Recherche en cours…";
  try {
    const donnees = await chercherFilms(titreRecherche, page);
    if (numero !== numeroRecherche) {
      return;
    }
    for (let i = 0; i < donnees.Search.length; i++) {
      const film = donnees.Search[i];
      if (!identifiants.includes(film.imdbID)) {
        films.appendChild(creerCarte(film));
        identifiants.push(film.imdbID);
      }
    }
    if (identifiants.length === 0) {
      message.textContent = "Aucun film trouvé.";
    } else {
      message.textContent =
        identifiants.length + " film(s) affiché(s) sur " + donnees.totalResults;
    }
    if (page * 10 >= Number(donnees.totalResults) || page >= 100) {
      boutonPlus.hidden = true;
    } else {
      boutonPlus.hidden = false;
    }
    page++;
  } catch (erreur) {
    if (numero === numeroRecherche) {
      message.textContent = erreur.message;
    }
  }
  if (numero === numeroRecherche) {
    boutonPlus.disabled = false;
  }
}
function nouvelleRecherche() {
  clearTimeout(delai);
  numeroRecherche++;
  const numero = numeroRecherche;
  titreRecherche = champ.value.trim();
  page = 1;
  identifiants = [];
  films.textContent = "";
  boutonPlus.hidden = true;
  boutonPlus.disabled = false;

  if (titreRecherche.length < 2) {
    message.textContent = "Saisissez au moins deux caractères.";
    return;
  }
  message.textContent = "Recherche en cours…";
  delai = setTimeout(function () {
    afficherResultats(numero);
  }, 350);
}

function envoyerFormulaire(evenement) {
  evenement.preventDefault();
  nouvelleRecherche();
}

function chargerPlus() {
  afficherResultats(numeroRecherche);
}

champ.addEventListener("input", nouvelleRecherche);
formulaire.addEventListener("submit", envoyerFormulaire);
boutonPlus.addEventListener("click", chargerPlus);
installerBoutonCle(nouvelleRecherche);
verifierCle();
const boutonEffacer = document.getElementById("effacer");

function effacerRecherche() {
  champ.value = "";
  nouvelleRecherche();
  champ.focus();
}

boutonEffacer.addEventListener("click", effacerRecherche);
