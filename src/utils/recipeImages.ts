import type { ImageSourcePropType } from "react-native"

// Metro doit connaitre chaque image a la compilation : require() n'accepte
// pas de chemin calcule, d'ou cette table de correspondance.
const catalogueImages: Record<string, ImageSourcePropType> = {
    "pates-thon.jpg": require("../../assets/images/recipes/pates-thon.jpg"),
    "omelette.jpg": require("../../assets/images/recipes/omelette.jpg"),
    "riz-legumes.jpg": require("../../assets/images/recipes/riz-legumes.jpg"),
    "couscous-poulet.jpg": require("../../assets/images/recipes/couscous-poulet.jpg"),
    "lasagnes.jpg": require("../../assets/images/recipes/lasagnes.jpg"),
    "salade-mechouia.jpg": require("../../assets/images/recipes/salade-mechouia.jpg"),
    "salade-lentilles.jpg": require("../../assets/images/recipes/salade-lentilles.jpg"),
    "bruschetta.jpg": require("../../assets/images/recipes/bruschetta.jpg"),
    "briks-oeuf.jpg": require("../../assets/images/recipes/briks-oeuf.jpg"),
    "soupe-legumes.jpg": require("../../assets/images/recipes/soupe-legumes.jpg"),
    "soupe-oignon.jpg": require("../../assets/images/recipes/soupe-oignon.jpg"),
    "veloute-potiron.jpg": require("../../assets/images/recipes/veloute-potiron.jpg"),
    "chorba.jpg": require("../../assets/images/recipes/chorba.jpg"),
    "crepes.jpg": require("../../assets/images/recipes/crepes.jpg"),
    "mousse-chocolat.jpg": require("../../assets/images/recipes/mousse-chocolat.jpg"),
    "gateau-yaourt.jpg": require("../../assets/images/recipes/gateau-yaourt.jpg"),
    "tarte-pommes.jpg": require("../../assets/images/recipes/tarte-pommes.jpg"),
    "porridge.jpg": require("../../assets/images/recipes/porridge.jpg"),
    "pancakes.jpg": require("../../assets/images/recipes/pancakes.jpg"),
    "pain-perdu.jpg": require("../../assets/images/recipes/pain-perdu.jpg"),
    "shakshuka.jpg": require("../../assets/images/recipes/shakshuka.jpg"),
    "mloukheya.jpg": require("../../assets/images/recipes/mloukheya.jpg"),
}

// Image du catalogue, ou photo personnelle (uri file://) copiee dans l'app
function getRecipeImage(image: string): ImageSourcePropType {
    // Recette personnelle sans photo : image par defaut
    if (image === "") return require("../../assets/icon.png")
    return catalogueImages[image] ?? { uri: image }
}

export {
    getRecipeImage,
}
