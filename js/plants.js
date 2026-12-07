
export let plants = [];

export async function chargerPlantes() {
    const categories = [
        "Aromatique",
        "Plante d'intérieur",
        "Arbre fruitier",
        "Succulente",
        "Plante ornementale"
    ];

    try {
        const response = await fetch("./data/plants.json");

        // Vérifier si la réponse est correcte
        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        // Transformer la réponse en objet JavaScript
        const data = await response.json();

        // Vider le tableau avant de le remplir
        plants = [];

        // Récupérer 5 plantes par catégorie
        categories.forEach((category) => {
            const plantesCategorie = data.plants
                .filter((plant) => plant.category === category)
                .slice(0, 5);

            plants.push(...plantesCategorie);
        });

    } catch (error) {
        console.error("Erreur lors du chargement des plantes :", error);
        throw error;
    }
}


