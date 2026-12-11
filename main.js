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

function supprimerJeu(index) {
  gaming.supprimerJeu(index);
  afficherJeux();
}
window.supprimerJeu = supprimerJeu;

function afficherJeux() {
  const zone = document.querySelector("#liste-jeux");
  zone.innerHTML = "";
  gaming.afficherJeux().forEach((jeux, index) => {
    zone.innerHTML += `
        <div class="carte">
        <h2>${jeux.nom}</h2>
        <p>Prix : ${jeux.prix}€ → ${calculerReduction(jeux.prix)}€</p>
        <p> ${verifierPrix(jeux.prix)}</p>
        <p>Categorie : ${jeux.categorie}</p>
        <button class="btn-supprimer" data-index="${index}">Supprimer</button>
      </div>
        `;
  });
  document.querySelectorAll(".btn-supprimer").forEach(btn => {
  btn.addEventListener("click", () => {
    gaming.supprimerJeu(this.index);
    afficherJeux();
  });
});
  document.querySelector("#compteur").textContent = gaming.nombreJeux();
}
afficherJeux();

document.querySelector("#form-ajout").addEventListener("submit", (event) => {
  event.preventDefault();

  const titre = document.querySelector("#nom").value;
  const prix = Number(document.querySelector("#prix").value);
  const categorie = document.querySelector("#categorie").value;

  if (titre === "" || !prix) {
    document.querySelector("#message-erreur").textContent =
      "Remplis tous les champs";
    return;
  }

  gaming.ajouterjeu(new Jeu(titre, prix, categorie));
  afficherJeux();
  document.querySelector("#form-ajout").reset();
});

document.querySelector("#btn-longs").addEventListener("click", () => {
  const cartes = document.querySelectorAll(".carte");
  cartes.forEach((carte, index) => {
    if (gaming.afficherJeux()[index].prix > 60) {
      carte.classList.add("jeu-chere");
    }
  });
});
