import { plants, chargerPlantes } from "./plants.js";

import "./weather.js";


const plantsList = document.getElementById("plants-list");
const addPlantBtn = document.getElementById("add-plant");
const formPlante = document.getElementById("form-plante");

const inputNom = document.querySelector("#inputNom");
const nomError = document.getElementById("nom-error");
const categoryError = document.getElementById("category-error");
const categoryPlante = document.getElementById("category-plante");
const expositionPlante = document.getElementById("exposition-plante");
const expositionError = document.getElementById("exposition-error");
const quantityPlante = document.getElementById("quantity-plante");
const quantityError = document.getElementById("quantity-error");
const prixPlante = document.getElementById("prix-plante");
const prixError = document.getElementById("prix-error");
const imagePlante = document.getElementById("image-plante");
const imageError = document.getElementById("image-error");

const totalPlants = document.getElementById("total-plants"); // Récupérer l'élément HTML qui affiche le nombre total de plantes
const totalQuantity = document.getElementById("total-quantity"); //affiche la quantité totale des plants
const totalValue = document.getElementById("total-value"); //totale prix :affiche la valeur totale du stock

const searchInput =document.getElementById("search-plant")
const  categoryFilter = document.getElementById("filter-category")
const sortSelect  = document.getElementById("sort-plants")


let erreurChargement = false;

try {
    await chargerPlantes();
    // window.plants = plants;
} catch (error) {
    erreurChargement = true;
}

// Déclarer l'ID de la plante sélectionnée pour la modification
let idPlanteAModifier = null;

// Règle de validation du nom
const nomRegex = /^[\p{L}\s'’-]+$/u;

function afficherPlantes(list = plants) {
  
  if (erreurChargement) {
    plantsList.textContent = "Impossible de charger les plantes.";

}else if(plants.length === 0){
    plantsList.textContent = "Aucune plante disponible pour le moment" 
  }  
  else if(list.length === 0){
    plantsList.textContent = "Aucun résultat ne correspond à votre recherche"
  }
  else {
  const cartesPlantes = list.map((plant) => {
    const article = document.createElement("article");
    article.className =
      "bg-white rounded-xl p-4 shadow-sm border border-green-100";

    const titlePlant = document.createElement("h3");
    titlePlant.className = "text-lg font-bold text-green-800 mb-2";
    titlePlant.textContent = plant.name;

    const image = document.createElement("img");
    image.className = "w-full h-48 object-cover rounded-lg mb-3";
    image.src = plant.image?.trim() || "images/no-image.png";
    image.alt = plant.name;
   
    // Ajouter la catégorie
    const categoryPlant = document.createElement("p");
    categoryPlant.textContent = plant.category;
    // Ajouter l'exposition
    const expositionPlant = document.createElement("p");
    expositionPlant.textContent = `Exposition : ${plant.exposition}`;
    // Ajouter la quantité
    const quantityDiv = document.createElement("div");
    const quantityPlant = document.createElement("p");
    quantityPlant.textContent = `Quantité : ${plant.quantity}`;
    quantityDiv.append(quantityPlant);
    if (plant.quantity <= 5) {
      const badgeCritique = document.createElement("span");
      badgeCritique.textContent = "Stock critique";
      quantityDiv.append(badgeCritique);
      quantityDiv.classList.add("flex", "gap-8");
      badgeCritique.classList.add(
        "border",
        "border-red-500",
        "rounded-xl",
        "px-2",
        "text-red-600",
        "bg-red-100",
      );
      

      
    }
    // Ajouter le prix
    const pricePlant = document.createElement("p");
    pricePlant.textContent = `Prix : ${plant.price} DH`;
    const actionDiv = document.createElement("div");
    actionDiv.className = "flex gap-2 mt-3";
    //button suprimer
    const btnSuprimer = document.createElement("button");
    btnSuprimer.textContent = "Supprimer";
    btnSuprimer.dataset.id = plant.id;
    btnSuprimer.classList.add(
      "flex-1",
      "rounded-lg",
      "border",
      "border-red-200",
      "bg-white",
      "px-4",
      "py-2",
      "text-red-700",
      "hover:bg-red-50",
      "cursor-pointer",
    );

    btnSuprimer.addEventListener("click", () => {
      const confirmation = confirm(
        "voulez-vous vraiment supprimer cette plante ?",
      );

      if (confirmation === true) {
        const nouvellePlantes = plants.filter((plant) => {
          return btnSuprimer.dataset.id !== plant.id;
        });

        plants.splice(0, plants.length, ...nouvellePlantes);
      }
      afficherPlantes();
    });

    actionDiv.appendChild(btnSuprimer);

    // button modifier
    const btnModifier = document.createElement("button");
    btnModifier.textContent = "Modifier";
    btnModifier.dataset.id = plant.id;
    btnModifier.classList.add(
      "flex-1",
      "rounded-lg",
      "border",
      "border-green-200",
      "bg-white",
      "px-4",
      "py-2",
      "text-green-700",
      "hover:bg-green-50",
      "cursor-pointer",
    );

    btnModifier.addEventListener("click", () => {
      const planteSelectionnee = plants.find((plant) => {
        return btnModifier.dataset.id === plant.id;
      });
      idPlanteAModifier = planteSelectionnee.id;
      formPlante.classList.remove("hidden");
      formPlante.scrollIntoView({ behavior: "smooth" });

      inputNom.value = planteSelectionnee.name;
      categoryPlante.value = planteSelectionnee.category;
      expositionPlante.value = planteSelectionnee.exposition;
      quantityPlante.value = planteSelectionnee.quantity;
      prixPlante.value = planteSelectionnee.price;
      imagePlante.value = planteSelectionnee.image;


    });

    actionDiv.appendChild(btnModifier);
    // append() : ajouter plusieurs éléments en même temps
    article.append(
      image,
      titlePlant,
      categoryPlant,
      expositionPlant,
      quantityDiv,
      pricePlant,
      actionDiv,
    );
    return article;
  });
  plantsList.replaceChildren(...cartesPlantes);
}
  actualiserKPIs();
 
}

function actualiserAffichage(){
  const recherche = searchInput.value.toLowerCase();
  const categorySelectioner = categoryFilter.value
  
  const plantesFiltrees =plants.filter((plant)=>{
    return(
      
      (plant.name.toLowerCase().includes(recherche) || 
      plant.scientificName.toLowerCase().includes(recherche))&&
     ( categorySelectioner === "" || plant.category === categorySelectioner) // Vérifie si la catégorie sélectionnée correspond à celle de la plante trouvée dans la recherche
    )
  })
  
  if(sortSelect.value === "name-asc"){
  plantesFiltrees.sort((a,b)=> a.name.localeCompare(b.name))
  }
  if(sortSelect.value === "name-desc"){
    plantesFiltrees.sort((a,b)=> b.name.localeCompare(a.name))

  }
  if(sortSelect.value === "price-asc"){
    plantesFiltrees.sort((a,b) => a.price-b.price)
  }
  if(sortSelect.value=== "price-desc"){
    plantesFiltrees.sort((a,b) => b.price-a.price)
  }
  if(sortSelect.value === "quantity"){
    plantesFiltrees.sort((a,b)=> a.quantity - b.quantity)
  }
  
  

  afficherPlantes(plantesFiltrees)
} 


afficherPlantes();
searchInput.addEventListener("input",actualiserAffichage)
categoryFilter.addEventListener("change",actualiserAffichage)
sortSelect.addEventListener("change",actualiserAffichage)


// Mettre à jour les indicateurs statistiques du stock
function actualiserKPIs() {
  totalPlants.textContent = plants.length;

  const sommeQuantites = plants.reduce(
    (somme, plant) => somme + plant.quantity,
    0,
  );
  totalQuantity.textContent = sommeQuantites;

  const sommePrix = plants.reduce((acc, n) => (acc += n.quantity * n.price), 0);
  totalValue.textContent = sommePrix;
}

addPlantBtn.addEventListener("click", () => {
  formPlante.classList.remove("hidden");
});

formPlante.addEventListener("submit", (event) => {
  event.preventDefault();

  let formulaireValide = true;

  if (!nomRegex.test(inputNom.value.trim())) {
    nomError.textContent = "Le nom est invalide";
    nomError.classList.remove("hidden");
    formulaireValide = false;
  } else {
    nomError.classList.add("hidden");
  }

  if (categoryPlante.value === "") {
    categoryError.textContent = "Sélectionnez une catégorie";
    categoryError.classList.remove("hidden");
    formulaireValide = false;
  } else {
    categoryError.classList.add("hidden");
  }

  if (expositionPlante.value === "") {
    expositionError.textContent = "Sélectionnez une exposition";
    expositionError.classList.remove("hidden");
    formulaireValide = false;
  } else {
    expositionError.classList.add("hidden");
  }

  if (quantityPlante.value === "" || Number(quantityPlante.value) < 1) {
    quantityError.textContent = "Entrez une quantité";
    quantityError.classList.remove("hidden");
    formulaireValide = false;
  } else {
    quantityError.classList.add("hidden");
  }

  if (prixPlante.value === "" || Number(prixPlante.value) < 0.01) {
    prixError.textContent = "Entrez un prix";
    prixError.classList.remove("hidden");
    formulaireValide = false;
  } else {
    prixError.classList.add("hidden");
  }

  if (imagePlante.checkValidity()) {
    imageError.classList.add("hidden");
  } else {
    imageError.textContent = "Entrez une URL correcte";
    imageError.classList.remove("hidden");
    formulaireValide = false;
  }

  if (!formulaireValide) {
    return;
  }

  const planteExiste = plants.some((plant) => {
    return (
      plant.id !== idPlanteAModifier &&
      plant.name.trim().toLowerCase() === inputNom.value.trim().toLowerCase() &&
      plant.category === categoryPlante.value
    );
  });

  if (planteExiste) {
    nomError.textContent = "cette plante existe déjà dans cette catégorie";
    nomError.classList.remove("hidden");
    return;
  }

  const nouvellePlante = {
    id: crypto.randomUUID(),
    name: inputNom.value.trim(),
    category: categoryPlante.value,
    exposition: expositionPlante.value,
    quantity: Number(quantityPlante.value),
    price: Number(prixPlante.value),
    image: imagePlante.value.trim(),
  };
  // Vérifier si l'utilisateur souhaite ajouter une nouvelle plante ou modifier une plante existante
  if (idPlanteAModifier === null) {
    plants.unshift(nouvellePlante);
    erreurChargement = false;
  } else {
    // Un ID est enregistré : rechercher la position de la plante à modifier
    const indexPlante = plants.findIndex((plant) => {
      return (plant.id === idPlanteAModifier);
    });
    // Remplacer les anciennes informations par les nouvelles en conservant le même ID
    plants[indexPlante] = {
      ...nouvellePlante,
      id: idPlanteAModifier,
    };
  }
      // Actualiser les cartes après l'enregistrement
  afficherPlantes();
  // Effacer l'ID de la plante modifiée pour pouvoir ajouter une nouvelle plante
  idPlanteAModifier = null;

  // Vider le formulaire après l'ajout
  formPlante.reset();

  //masquer le formulaire après l'ajout
  formPlante.classList.add("hidden");
});

inputNom.addEventListener("input", () => {
  if (!nomRegex.test(inputNom.value.trim())) {
    nomError.textContent = "le nom est invalide";
    nomError.classList.remove("hidden");
  } else {
    nomError.classList.add("hidden");
  }
});

categoryPlante.addEventListener("change", () => {
  if (categoryPlante.value === "") {
    categoryError.textContent = "Sélectionnez une catégorie";
    categoryError.classList.remove("hidden");
  } else {
    categoryError.classList.add("hidden");
  }
});

expositionPlante.addEventListener("change", () => {
  if (expositionPlante.value === "") {
    expositionError.textContent = "Sélectionnez une exposition";
    expositionError.classList.remove("hidden");
  } else {
    expositionError.classList.add("hidden");
  }
});

quantityPlante.addEventListener("input", () => {
  if (quantityPlante.value === "" || Number(quantityPlante.value) < 1) {
    quantityError.textContent = "Entrez une quantité";
    quantityError.classList.remove("hidden");
  } else {
    quantityError.classList.add("hidden");
  }
});

prixPlante.addEventListener("input", () => {
  if (prixPlante.value === "" || Number(prixPlante.value) < 0.01) {
    prixError.textContent = "Entrez un prix";
    prixError.classList.remove("hidden");
  } else {
    prixError.classList.add("hidden");
  }
});

// checkValidity() : Vérifie si l'URL est valide, meme si le champ vide car l'image est facultative (sans required)

imagePlante.addEventListener("input", () => {
  if (imagePlante.checkValidity()) {
    imageError.classList.add("hidden");
  } else {
    imageError.textContent = "Entrez une URL correcte";
    imageError.classList.remove("hidden");
  }
});



// Calcule le prix moyen des plantes d'une catégorie (category) donnée, puis affiche ce résultat dans une card intitulée « Prix moyen ». Si l'inventaire est vide,



function moyenplant(plants,category){
  let somme = 0
  const plantMap = plants.forEach(plant => {
   if(plant.category ===category) {
    somme +=plant.price
    const moyenne = somme /plantMap.length
   }
  });
}
console.log(moyenplant())



















