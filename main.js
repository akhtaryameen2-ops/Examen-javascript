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
    boutique.afficherJeux().forEach((jeux, index)=> {
        zone.innerHTML += `
        <div class="carte">
        <h2>${jeux.nom}</h2>
        <p>Prix : ${jeux.prix}€ → ${calculerReduction(jeux.prix)}€</p>
        <p>Genre : ${jeux.categorie}</p>
        <button onclick="supprimerEtAfficher(${index})">Supprimer</button>
      </div>
        `
    })
      document.querySelector("#compteur").textContent = "Nombre de jux : " + cinema.nombreFilms();

}