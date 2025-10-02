class Modale {
  #titre;
  #image;
  #auteur;
  #editeur;
  #pages;
  #description;

  /**
   *
   * @param {string} titre
   * @param {string} image
   * @param {string} auteur
   * @param {string} editeur
   * @param {string} pages
   * @param {string} description
   */
  constructor(titre, image, auteur, editeur, pages, description) {
    this.#titre = titre;
    this.#image = image;
    this.#auteur = auteur;
    this.#editeur = editeur;
    this.#pages = pages;
    this.#description = description;
    this.#injectHTML();
  }

  /**
   *Méthode qui retourne le HTML de la modale
   */
  #injectHTML() {
    const conteneur = document.querySelector("[data-boite-modale]");

    conteneur.innerHTML = "";

    const gabaritHTML = `
      <div class="modale">
          <button class="modale-fermer">X</button>
          <div class="modale-image">
            <img src="${this.#image}" alt="${this.#titre}">
          </div>
          <div class="modale-texte">
            <h2>Titre : ${this.#titre}</h2>
            <h3>Auteur : ${this.#auteur}</h3>
            <h3>Éditeur : ${this.#editeur}</h3>
            <h3>Pages : ${this.#pages}</h3>
            <p>${this.#description}</p>
        </div>
      </div>
    `;

    conteneur.insertAdjacentHTML("beforeend", gabaritHTML);

    conteneur.classList.add("active");

    const boutonFermer = conteneur.querySelector(".modale-fermer");
    boutonFermer.addEventListener("click", this.fermer.bind(this));
  }

  /**
   * Méthode qui ferme la modale
   */
  fermer() {
    document.querySelector("[data-boite-modale]").classList.remove("active");
  }
}

export default Modale;
