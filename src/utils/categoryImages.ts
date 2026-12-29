import type { ImageSourcePropType } from "react-native"
import type { Category } from "@/types/recipe.types"

// Record oblige a donner une photo a chaque categorie
const categoryImages: Record<Category, ImageSourcePropType> = {
    entree: require("../../assets/images/categories/entree.jpg"),
    soupe: require("../../assets/images/categories/soupe.jpg"),
    plat: require("../../assets/images/categories/plat.jpg"),
    dessert: require("../../assets/images/categories/dessert.jpg"),
    "petit-dejeuner": require("../../assets/images/categories/petit-dejeuner.jpg"),
}

export {
    categoryImages,
}
