export function valeur(texte) {
    if (!texte || texte === "N/A") {
        return "Non disponible";
    }
    return texte;
}

export function afficherPoster(image, film) {
    image.alt = "Affiche de " + film.Title;
    image.onerror = function () {
        image.onerror = null;
        image.src = "images/placeholder.svg";
    };
    if (film.Poster && film.Poster !== "N/A") {
        image.src = film.Poster;
    } else {
        image.src = "images/placeholder.svg";
    }
}

export function creerCarte(film, avecResume = false) {
    const carte = document.createElement("article");
    carte.classList.add("carte");

    const image = document.createElement("img");
    afficherPoster(image, film);
    const contenu = document.createElement("div");
    contenu.classList.add("contenu-carte");

    const titre = document.createElement("h3");
    titre.textContent = film.Title;
    contenu.appendChild(titre);

    const annee = document.createElement("p");
    annee.classList.add("secondaire");
    annee.textContent = valeur(film.Year);
    contenu.appendChild(annee);

    if (avecResume) {
        const resume = document.createElement("p");
        resume.textContent = valeur(film.Plot);
        contenu.appendChild(resume);
    }

    const lien = document.createElement("a");
    lien.classList.add("bouton");
    lien.href = "movie.html?id=" + encodeURIComponent(film.imdbID);
    lien.textContent = "En savoir plus";
    contenu.appendChild(lien);
    carte.appendChild(image);
    carte.appendChild(contenu);
    return carte;
}

