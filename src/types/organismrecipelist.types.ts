import type { ReactElement } from "react"
import type { Recipe } from "@/types/recipe.types"

type OrganismRecipeListProps = {
    recipes: readonly Recipe[]
    onSelect: (id: Recipe["id"]) => void
    emptyMessage: string
    header?: ReactElement
    // Boutons affiches sous chaque carte seulement si les fonctions sont fournies
    onEdit?: (recipe: Recipe) => void
    onDelete?: (recipe: Recipe) => void
}

export type {
    OrganismRecipeListProps,
}
