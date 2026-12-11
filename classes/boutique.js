export class boutique {
    constructor() {
        this.jeux = [];
    }
    ajouterjeu(jeu){
        this.jeux.push(jeu);
    }
    supprimerJeu(index){
        this.jeux.splice(index,1);
        afficherJeux();
    }
    afficherJeux(){
        return this.jeux
    }
    nombreJeux(){
        return this.jeux.length
    }
}