import type { Ingredient, Recipe } from "@/types/recipe.types"

type ShoppingItem = Ingredient & {
    readonly id: string
    recipeId: Recipe["id"]
    recipeTitle: string
    checked: boolean
}

export type {
    ShoppingItem,
}
