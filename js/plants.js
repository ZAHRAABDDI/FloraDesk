export let plants=[]

export async function chargerPlantes() {
    const response = await fetch("./data/plants.json");
    const data= await response.json()
     
    const categories = [
    "Aromatique",
    "Plante d'intérieur",
    "Arbre fruitier",
    "Succulente",
    "Plante ornementale"
];

plants = [];

categories.forEach((category) => {
    const plantesCategorie = data.plants
        .filter((plant) => plant.category === category)
        .slice(0, 5);

    plants.push(...plantesCategorie);
});
    //  console.log(plants.length);
}
