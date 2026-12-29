import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { useShallow } from "zustand/react/shallow"
import { zustandStorage } from "@/store/storage"
import { useAuthStore, useCurrentUserId } from "@/store/useAuthStore"
import type { ShoppingItem } from "@/types/shopping.types"
import type { ShoppingActions, ShoppingCounter, ShoppingState } from "@/types/shoppingstore.types"
import { createId } from "@/utils/createId"
import { mergeShoppingItems } from "@/utils/mergeShoppingItems"
import { removeUser } from "@/utils/removeUser"
import { scaleQuantity } from "@/utils/scaleQuantity"

const noItems: ShoppingItem[] = []

const useShoppingStore = create<ShoppingState & ShoppingActions>()(
    persist(
        (set) => {
            const updateItems = (update: (items: ShoppingItem[]) => ShoppingItem[]) => {
                const userId = useAuthStore.getState().currentUserId
                if (userId === null) return
                set((state) => ({
                    items: {
                        ...state.items,
                        [userId]: update(state.items[userId] ?? []),
                    },
                }))
            }

            return {
                items: {},
                addFromRecipe: (recipe, servings) => updateItems((items) => mergeShoppingItems([
                    ...items,
                    ...recipe.ingredients.map((ingredient) => ({
                        ...ingredient,
                        id: createId(),
                        quantity: scaleQuantity(ingredient.quantity, recipe.servings, servings),
                        recipeId: recipe.id,
                        recipeTitle: recipe.title,
                        checked: false,
                    })),
                ])),
                toggleItem: (id) => updateItems((items) => items.map((item) => (
                    item.id === id ? { ...item, checked: !item.checked } : item
                ))),
                removeChecked: () => updateItems((items) => items.filter((item) => !item.checked)),
                clearAll: () => updateItems(() => []),
                deleteUserData: (userId) => set((state) => ({
                    items: removeUser(state.items, userId),
                })),
            }
        },
        {
            name: "shopping",
            storage: createJSONStorage(() => zustandStorage),
            partialize: (state) => ({ items: state.items }),
        },
    ),
)

function useShoppingItems(): ShoppingItem[] {
    const userId = useCurrentUserId()
    return useShoppingStore((state) => (
        userId === null ? noItems : state.items[userId] ?? noItems
    ))
}

// Valeur derivee : le compteur est calcule, jamais stocke
function useShoppingCounter(): ShoppingCounter {
    const userId = useCurrentUserId()
    return useShoppingStore(useShallow((state) => {
        const items = userId === null ? noItems : state.items[userId] ?? noItems
        return {
            checked: items.filter((item) => item.checked).length,
            total: items.length,
        }
    }))
}

export {
    useShoppingCounter,
    useShoppingItems,
    useShoppingStore,
}
