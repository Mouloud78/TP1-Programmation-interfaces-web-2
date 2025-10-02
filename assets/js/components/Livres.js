class Livres {
  /**
   *
   * @param {string} infos
   */
  constructor(infos) {
    this.titre = infos.titre;
    this.auteur = infos.auteur;
    this.description = infos.description;
    this.prix = infos.prix;
    this.editeur = infos.editeur;
    this.pages = infos.pages;
    this.image = infos.image;
    this.nouveaute = infos.nouveaute;
    this.categorie = infos.categorie;
  }

  /**
   * Méthode qui retourne le HTML des livres dans la grille
   *
   * @returns
   */
  injectLivre() {
    return `
      <div class="livre-carte">
        <img src="${this.image}" alt="${this.titre}">
        <h2>${this.titre}</h2>
        <div class="footer__carte">
          <p class="prix">${this.prix} $</p>
          <button class="btn-ajouter">Ajouter</button>
        </div>
      </div>
    `;
  }
}

export default Livres;
