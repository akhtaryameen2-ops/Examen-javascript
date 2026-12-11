import { Jeu } from "../classes/jeu.js";
import { boutique } from "../classes/boutique.js";
import { calculerReduction } from "../fonctions/fonctions.js";
import { verifierPrix } from "../fonctions/fonctions.js";
import { gta } from "../data/jeux.js";
import { minecraft } from "../data/jeux.js";
import { ea } from "../data/jeux.js";
import { elden } from "../data/jeux.js";


let gaming = new boutique();
gaming.ajouterjeu(gta);
gaming.ajouterjeu(minecraft);
gaming.ajouterjeu(ea);
gaming.ajouterjeu(elden);


function afficherJeux() {
    const zone = document.querySelector("#liste-jeux");
    zone.innerHTML = "";
    gaming.afficherJeux().forEach((jeux, index)=> {
        zone.innerHTML += `
        <div class="carte">
        <h2>${jeux.nom}</h2>
        <p>Prix : ${jeux.prix}€ → ${calculerReduction(jeux.prix)}€</p>
        <p>Categorie : ${jeux.categorie}</p>
        <button onclick="supprimerEtAfficher(${index})">Supprimer</button>
      </div>
        `
    })

      document.querySelector("#compteur").textContent = "Nombre de jeux : " + gaming.nombreJeux();

}
afficherJeux();