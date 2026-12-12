 export function valeur(texte) {
    return texte && texte !== "N/A" ? texte : "Non disponible";
}

export function afficherPoster(image, film) {
    image.src = film.Poster && film.Poster !== "N/A"
        ? film.Poster : "images/placeholder.svg";
    image.alt = "Affiche de " + film.Title;
    image.addEventListener("error", () => {
        image.src = "images/placeholder.svg";
    }, { once: true });
}

export function creerCarte(film, avecResume = false) {
    const carte = document.createElement("article");
    carte.classList.add("card");
    const image = document.createElement("img");
    afficherPoster(image, film);
    image.loading = "lazy";

    const contenu = document.createElement("div");
    contenu.classList.add("card-content");
    const titre = document.createElement("h3");
    titre.textContent = film.Title;
    const annee = document.createElement("p");
    annee.classList.add("muted");
    annee.textContent = valeur(film.Year);
    contenu.appendChild(titre);
    contenu.appendChild(annee);
    if (avecResume) {
        const resume = document.createElement("p");
        resume.textContent = valeur(film.Plot);
        contenu.appendChild(resume);
    }
    const lien = document.createElement("a");
    lien.classList.add("button");
    lien.href = "movie.html?id=" + encodeURIComponent(film.imdbID);
    lien.textContent = "En savoir plus";
    lien.setAttribute("aria-label", "En savoir plus sur " + film.Title);
    contenu.appendChild(lien);
    carte.appendChild(image);
    carte.appendChild(contenu);
    return carte;
}

