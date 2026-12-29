import type { Category, Difficulty } from "@/types/recipe.types"

// Record oblige a donner un libelle a chaque valeur de l'union
const categoryLabels: Record<Category, string> = {
    entree: "Entrées",
    soupe: "Soupes",
    plat: "Plats",
    dessert: "Desserts",
    "petit-dejeuner": "Petit-déjeuner",
}

const categoryIcons: Record<Category, string> = {
    entree: "🥗",
    soupe: "🍲",
    plat: "🍝",
    dessert: "🍰",
    "petit-dejeuner": "🥐",
}

const difficultyLabels: Record<Difficulty, string> = {
    facile: "Facile",
    moyen: "Moyen",
    difficile: "Difficile",
}

export {
    categoryIcons,
    categoryLabels,
    difficultyLabels,
}
