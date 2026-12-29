import type { ShoppingSection } from "@/types/organismshoppinglist.types"
import type { ShoppingItem } from "@/types/shopping.types"

// Transforme la liste plate en sections pour la SectionList
function groupByRecipe(items: readonly ShoppingItem[]): ShoppingSection[] {
    const groups = items.reduce<Record<string, ShoppingItem[]>>((result, item) => ({
        ...result,
        [item.recipeId]: [...(result[item.recipeId] ?? []), item],
    }), {})

    return Object.entries(groups).map(([recipeId, data]) => ({
        key: recipeId,
        title: data[0]?.recipeTitle ?? "",
        data,
    }))
}

export {
    groupByRecipe,
}
