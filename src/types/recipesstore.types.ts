import type { Category, Recipe, RecipeInput } from "@/types/recipe.types"
import type { Status } from "@/types/status.types"
import type { UserId } from "@/types/user.types"

type RequestState = {
    status: Status
    error: string
}

type RecipeDetail = RequestState & {
    recipe: Recipe | null
}

type RecipesState = {
    catalogue: Recipe[]
    catalogueRequest: RequestState
    dailyRecipe: Recipe | null
    dailyRequest: RequestState
    categoryRecipes: Recipe[]
    categoryRequest: RequestState
    searchResults: Recipe[]
    searchRequest: RequestState
    // Un detail par recette : deux onglets peuvent afficher deux recettes
    details: Record<Recipe["id"], RecipeDetail>
    personalRecipes: Record<UserId, Recipe[]>
    simulateErrors: boolean
}

type RecipesActions = {
    loadCatalogue: () => Promise<void>
    drawDailyRecipe: () => Promise<void>
    loadCategory: (category: Category) => Promise<void>
    searchRecipes: (text: string) => Promise<void>
    loadRecipe: (id: Recipe["id"]) => Promise<RecipeDetail>
    // Renvoie l'identifiant de la recette creee
    addRecipe: (input: RecipeInput) => Recipe["id"]
    updateRecipe: (id: Recipe["id"], input: RecipeInput) => void
    deleteRecipe: (id: Recipe["id"]) => void
    setSimulateErrors: (enabled: boolean) => void
    deleteUserData: (userId: UserId) => void
}

export type {
    RecipeDetail,
    RecipesActions,
    RecipesState,
    RequestState,
}
