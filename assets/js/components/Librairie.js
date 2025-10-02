import Livres from "./Livres.js";
import Modale from "./Modale.js";

class Librairie {
  /**
   *
   * @param {string[]} listeLivres
   */
  constructor(listeLivres) {
    this.listeLivres = [];
    listeLivres.forEach((livre) => {
      this.listeLivres.push(new Livres(livre));
    });

    this.titre;
    this.image;
    this.auteur;
    this.editeur;
    this.pages;
    this.description;

    this.grille = document.querySelector(".carte");
    this.categorieLivre = document.querySelectorAll("[data-categorie]");

    this.initialiser();
  }

  /**
   *Méthode qui affiche les livres par catégorie
   *
   * @param {string} categorie
   */
  afficherLivresParCategorie(categorie) {
    let livresAFiltrer;

    if (categorie === "Tous") {
      livresAFiltrer = this.listeLivres;
    } else if (categorie === "Nouveautés") {
      livresAFiltrer = this.listeLivres.filter(
        (livre) => livre.nouveaute === true
      );
    } else {
      livresAFiltrer = this.listeLivres.filter(
        (livre) => livre.categorie === categorie
      );
    }

    this.grille.innerHTML = "";
    livresAFiltrer.forEach((livre) => {
      this.grille.insertAdjacentHTML("beforeend", livre.injectLivre());
    });

    const livres = this.grille.querySelectorAll(".livre-carte");

    /**
     * Ajouter un évenement clic sur chaque livre pour afficher la modale
     */
    livres.forEach((livre, index) => {
      livre.addEventListener("click", function declencheur(evenement) {
        const declencheur = evenement.target;
        if (declencheur.closest(".btn-ajouter") != null) {
          //TODO - Ajout au panier
        } else {
          const livreCliquee = livresAFiltrer[index];
          if (livreCliquee) {
            new Modale(
              livreCliquee.titre,
              livreCliquee.image,
              livreCliquee.auteur,
              livreCliquee.editeur,
              livreCliquee.pages,
              livreCliquee.description
            );
          }
        }
      });
    });
  }

  /**
   *Méthode qui gére le clic sur un livre
   *
   * @param {Event} evenement
   */
  livresFiltrees(evenement) {
    const categorie = evenement.currentTarget.getAttribute("data-categorie");
    this.mettreAJourFiltreActif(categorie);
    this.afficherLivresParCategorie(categorie);
  }

  /**
   * Méthode qui permet d'attacher l'evenement clic sur les livres
   */
  attacherEvenementFiltres() {
    this.categorieLivre.forEach((element) => {
      element.addEventListener("click", this.livresFiltrees.bind(this));
    });
  }

  /**
   * Métode qui permet d'ajouter une classe ctive au livre cliquée
   *
   * @param {string} categorie
   */
  mettreAJourFiltreActif(categorie) {
    this.categorieLivre.forEach((element) => {
      const cat = element.getAttribute("data-categorie");
      if (cat === categorie) {
        element.classList.add("actif");
      } else {
        element.classList.remove("actif");
      }
    });
  }

  initialiser() {
    this.mettreAJourFiltreActif("Nouveautés");
    this.afficherLivresParCategorie("Nouveautés");
    this.attacherEvenementFiltres();
  }
}

export default Librairie;
