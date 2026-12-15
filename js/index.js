import {
  filmParTitre,
  chercherFilms,
  detailsFilm,
  installerBoutonCle,
  verifierCle,
} from "./api.js";
import { creerCarte } from "./cartes.js";

const films = document.getElementById("films");
const message = document.getElementById("message");
const boutonPlus = document.getElementById("plus");
const boutonCle = document.getElementById("cle");

const tendances = [
  "Spider-Man: Brand New Day",
  "Dune: Part Three",
  "Marsupilami",
];
const secours = ["Titanic", "Avatar", "Interstellar"];
let identifiants = [];
let page = 1;

function verifierAffiche(image) {
  return new Promise(function (resolve) {
    image.onload = function () {
      resolve(true);
    };
    image.onerror = function () {
      resolve(false);
    };
    if (image.complete) {
      resolve(image.naturalWidth > 0);
    }
  });
}

async function ajouterFilm(film) {
  if (
    identifiants.includes(film.imdbID) ||
    !film.Poster ||
    film.Poster === "N/A"
  ) {
    return null;
  }

  const carte = creerCarte(film, true);
  const image = carte.querySelector("img");
  const afficheValide = await verifierAffiche(image);

  if (!afficheValide) {
    return null;
  }

  films.appendChild(carte);
  identifiants.push(film.imdbID);
  return carte;
}

async function chargerTendances() {
  films.textContent = "";
  message.textContent = "";
  identifiants = [];
  page = 1;
  boutonPlus.hidden = false;
  boutonPlus.disabled = true;
  boutonCle.disabled = true;

  const titres = tendances.concat(secours);

  try {
    for (let i = 0; i < titres.length && identifiants.length < 3; i++) {
      try {
        const film = await filmParTitre(titres[i]);
        await ajouterFilm(film);
      } catch (erreur) {
        console.error(erreur);
      }
    }
  } finally {
    boutonPlus.disabled = false;
    boutonCle.disabled = false;
  }
}

async function chargerPlus() {
  boutonPlus.disabled = true;
  boutonCle.disabled = true;
  let termine = false;
  let premiereCarte = null;
  let pagesLues = 0;

  try {
    while (!premiereCarte && !termine && pagesLues < 3) {
      const donnees = await chercherFilms("love", page, "2024");
      const resultats = donnees.Search || [];

      for (let i = 0; i < resultats.length; i++) {
        let film = resultats[i];

        if (!identifiants.includes(film.imdbID)) {
          try {
            const details = await detailsFilm(film.imdbID, "short");
            if (!details.Poster || details.Poster === "N/A") {
              details.Poster = film.Poster;
            }
            film = details;
          } catch (erreur) {
            console.error(erreur);
          }

          const carte = await ajouterFilm(film);
          if (!premiereCarte && carte) {
            premiereCarte = carte;
          }
        }
      }

      termine =
        resultats.length === 0 ||
        page * 10 >= Number(donnees.totalResults) ||
        page >= 100;
      page++;
      pagesLues++;
    }

    if (premiereCarte) {
      premiereCarte.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } catch (erreur) {
    console.error(erreur);
  } finally {
    boutonPlus.hidden = false;
    boutonPlus.disabled = termine;
    boutonCle.disabled = false;
  }
}

boutonPlus.hidden = false;
boutonPlus.addEventListener("click", chargerPlus);
installerBoutonCle(chargerTendances);

if (verifierCle()) {
  chargerTendances();
} else {
  boutonPlus.disabled = true;
  message.textContent = "Ajoute ta clé API pour afficher les films.";
}
