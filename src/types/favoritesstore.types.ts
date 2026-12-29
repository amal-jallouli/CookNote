import type { Recipe } from "@/types/recipe.types"
import type { UserId } from "@/types/user.types"

type FavoritesState = {
    favorites: Record<UserId, Recipe["id"][]>
}

type FavoritesActions = {
    toggleFavorite: (id: Recipe["id"]) => void
    removeFavorite: (id: Recipe["id"]) => void
    deleteUserData: (userId: UserId) => void
}

export type {
    FavoritesActions,
    FavoritesState,
}
