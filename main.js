import { Jeu } from "../classes/jeu.js";
import { boutique } from "../classes/boutique.js";
import { calculerReduction } from "../fonctions/fonctions.js";
import { verifierPrix } from "../fonctions/fonctions.js";
import { gta } from "../data/jeux.js";
import { minecraft } from "../data/jeux.js";
import { ea } from "../data/jeux.js";
import { elden } from "../data/jeux.js";


let boutique = new boutique();
boutique.ajouterjeu(gta);
boutique.ajouterjeu(minecraft);
boutique.ajouterjeu(ea);
boutique.ajouterjeu(elden);


function afficherJeux() {
    const zone = document.querySelector("#liste-jeux");
    zone.innerHTML = "";
    cinema.afficherFilm().forEach((film, index)=> {
        zone.innerHTML += `
        <div class="carte">
        <h2>${film.titre}</h2>
        <p>Durée : ${film.duree} min</p>
        <p>Prix : ${film.prix}€ → ${calculerPromo(film.prix)}€</p>
        <p>Genre : ${film.genre}</p>
        <p>${verifierDuree(film.duree)}</p>
        <button onclick="supprimerEtAfficher(${index})">Supprimer</button>
      </div>
        `
    })
      document.querySelector("#compteur").textContent = "Nombre de films : " + cinema.nombreFilms();

}