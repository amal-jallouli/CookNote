import type { Category } from "@/types/recipe.types"

type MoleculeCategoryCardProps = {
    category: Category
    onPress: (category: Category) => void
}

export type {
    MoleculeCategoryCardProps,
}
