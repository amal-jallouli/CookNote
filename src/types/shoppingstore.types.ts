import type { Recipe } from "@/types/recipe.types"
import type { ShoppingItem } from "@/types/shopping.types"
import type { UserId } from "@/types/user.types"

type ShoppingState = {
    items: Record<UserId, ShoppingItem[]>
}

type ShoppingActions = {
    addFromRecipe: (recipe: Recipe, servings: number) => void
    toggleItem: (id: ShoppingItem["id"]) => void
    removeChecked: () => void
    clearAll: () => void
    deleteUserData: (userId: UserId) => void
}

type ShoppingCounter = {
    checked: number
    total: number
}

export type {
    ShoppingActions,
    ShoppingCounter,
    ShoppingState,
}
