import type { Category, Recipe } from "@/types/recipe.types"
import { isRecipe } from "@/utils/guards"
import recipesJson from "../../assets/data/recipes.json"

class RecipeNotFoundError extends Error {
    readonly recipeId: string

    constructor(recipeId: string) {
        super(`Aucune recette ne correspond à l'identifiant « ${recipeId} »`)
        this.name = "RecipeNotFoundError"
        this.recipeId = recipeId
    }
}

const MIN_DELAY = 300
const MAX_DELAY = 800

let simulateErrors = false
let requestCount = 0

function setSimulateErrors(enabled: boolean): void {
    simulateErrors = enabled
    requestCount = 0
}

// Le JSON est traite comme une valeur inconnue, puis valide par la garde de type
function loadCatalogue(): Recipe[] {
    const data: unknown = recipesJson
    if (!Array.isArray(data) || !data.every(isRecipe)) {
        throw new Error("Le catalogue de recettes n'est pas valide")
    }
    return data
}

// Simule une vraie source de donnees : attente de 300 a 800 ms, erreurs possibles
function request<T>(read: () => T): Promise<T> {
    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY)
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                if (simulateErrors) {
                    requestCount += 1
                    // Une requete sur 3 echoue
                    if (requestCount % 3 === 0) throw new Error("Erreur simulée : la requête a échoué")
                }
                resolve(read())
            } catch (error) {
                reject(error)
            }
        }, delay)
    })
}

function getAll(): Promise<Recipe[]> {
    return request(loadCatalogue)
}

function getById(id: Recipe["id"]): Promise<Recipe> {
    return request(() => {
        const recipe = loadCatalogue().find((item) => item.id === id)
        if (recipe === undefined) throw new RecipeNotFoundError(id)
        return recipe
    })
}

function getByCategory(category: Category): Promise<Recipe[]> {
    return request(() => loadCatalogue().filter((item) => item.category === category))
}

// Recherche dans le titre et dans les ingredients
function search(text: string): Promise<Recipe[]> {
    const query = text.trim().toLowerCase()
    return request(() => loadCatalogue().filter((item) =>
        item.title.toLowerCase().includes(query)
        || item.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(query)),
    ))
}

function getRandom(): Promise<Recipe> {
    return request(() => {
        const recipes = loadCatalogue()
        const recipe = recipes[Math.floor(Math.random() * recipes.length)]
        if (recipe === undefined) throw new Error("Le catalogue est vide")
        return recipe
    })
}

const recipeRepository = {
    getAll,
    getById,
    getByCategory,
    search,
    getRandom,
    setSimulateErrors,
}

export {
    RecipeNotFoundError,
    recipeRepository,
}
