import type { ReactElement } from "react"
import type { Category } from "@/types/recipe.types"

type OrganismCategoryGridProps = {
    categories: readonly Category[]
    onSelect: (category: Category) => void
    header?: ReactElement
}

export type {
    OrganismCategoryGridProps,
}
