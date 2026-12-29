import type { Rating } from "@/types/journal.types"
import type { Category, Difficulty, Ingredient, Recipe } from "@/types/recipe.types"

const categories: readonly Category[] = ["entree", "soupe", "plat", "dessert", "petit-dejeuner"]
const difficulties: readonly Difficulty[] = ["facile", "moyen", "difficile"]

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isPositiveNumber(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value) && value > 0
}

function isCategory(value: unknown): value is Category {
    return categories.some((category) => category === value)
}

function isDifficulty(value: unknown): value is Difficulty {
    return difficulties.some((difficulty) => difficulty === value)
}

function isIngredient(value: unknown): value is Ingredient {
    return isRecord(value)
        && typeof value.name === "string"
        && isPositiveNumber(value.quantity)
        && typeof value.unit === "string"
}

// Verifie a l'execution qu'une valeur inconnue (JSON) est bien une recette
function isRecipe(value: unknown): value is Recipe {
    return isRecord(value)
        && typeof value.id === "string"
        && typeof value.title === "string"
        && isCategory(value.category)
        && isDifficulty(value.difficulty)
        && isPositiveNumber(value.durationMin)
        && isPositiveNumber(value.servings)
        && typeof value.image === "string"
        && Array.isArray(value.ingredients)
        && value.ingredients.every(isIngredient)
        && Array.isArray(value.steps)
        && value.steps.every((step) => typeof step === "string")
}

function isRating(value: number): value is Rating {
    return Number.isInteger(value) && value >= 1 && value <= 5
}

export {
    categories,
    difficulties,
    isCategory,
    isDifficulty,
    isIngredient,
    isRating,
    isRecipe,
    isRecord,
}
