import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { zustandStorage } from "@/store/storage"
import { useAuthStore, useCurrentUserId } from "@/store/useAuthStore"
import type { FavoritesActions, FavoritesState } from "@/types/favoritesstore.types"
import type { Recipe } from "@/types/recipe.types"
import { removeUser } from "@/utils/removeUser"

const noFavorites: Recipe["id"][] = []

const useFavoritesStore = create<FavoritesState & FavoritesActions>()(
    persist(
        (set) => {
            const updateFavorites = (update: (ids: Recipe["id"][]) => Recipe["id"][]) => {
                const userId = useAuthStore.getState().currentUserId
                if (userId === null) return
                set((state) => ({
                    favorites: {
                        ...state.favorites,
                        [userId]: update(state.favorites[userId] ?? []),
                    },
                }))
            }

            return {
                favorites: {},
                toggleFavorite: (id) => updateFavorites((ids) => (
                    ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]
                )),
                removeFavorite: (id) => updateFavorites((ids) => ids.filter((item) => item !== id)),
                deleteUserData: (userId) => set((state) => ({
                    favorites: removeUser(state.favorites, userId),
                })),
            }
        },
        {
            name: "favorites",
            storage: createJSONStorage(() => zustandStorage),
            partialize: (state) => ({ favorites: state.favorites }),
        },
    ),
)

function useFavoriteIds(): Recipe["id"][] {
    const userId = useCurrentUserId()
    return useFavoritesStore((state) => (
        userId === null ? noFavorites : state.favorites[userId] ?? noFavorites
    ))
}

function useIsFavorite(id: Recipe["id"]): boolean {
    return useFavoriteIds().includes(id)
}

export {
    useFavoriteIds,
    useFavoritesStore,
    useIsFavorite,
}
