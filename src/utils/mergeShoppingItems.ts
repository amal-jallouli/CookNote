import type { ShoppingItem } from "@/types/shopping.types"

const SHARED_ID = "shared"
const SHARED_TITLE = "Commun à plusieurs recettes"

// Un article deja achete n'est jamais fusionne : il ne faut pas le racheter
function isSameIngredient(first: ShoppingItem, second: ShoppingItem): boolean {
    return !first.checked
        && !second.checked
        && first.name.toLowerCase() === second.name.toLowerCase()
        && first.unit.toLowerCase() === second.unit.toLowerCase()
}

function mergeTwoItems(first: ShoppingItem, second: ShoppingItem): ShoppingItem {
    const isSameRecipe = first.recipeId === second.recipeId
    return {
        ...first,
        quantity: Math.round((first.quantity + second.quantity) * 100) / 100,
        recipeId: isSameRecipe ? first.recipeId : SHARED_ID,
        recipeTitle: isSameRecipe ? first.recipeTitle : SHARED_TITLE,
    }
}

// Additionne les quantites des ingredients qui ont le meme nom et la meme unite
function mergeShoppingItems(items: readonly ShoppingItem[]): ShoppingItem[] {
    return items.reduce<ShoppingItem[]>((result, item) => {
        const existing = result.find((other) => isSameIngredient(other, item))
        if (existing === undefined) return [...result, item]
        return result.map((other) => (
            other.id === existing.id ? mergeTwoItems(other, item) : other
        ))
    }, [])
}

export {
    mergeShoppingItems,
}
