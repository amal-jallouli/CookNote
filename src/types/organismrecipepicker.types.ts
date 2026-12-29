import type { Recipe } from "@/types/recipe.types"

type OrganismRecipePickerProps = {
    visible: boolean
    recipes: readonly Recipe[]
    onSelect: (id: Recipe["id"]) => void
    onClose: () => void
}

export type {
    OrganismRecipePickerProps,
}
