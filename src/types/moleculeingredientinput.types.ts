import type { IngredientField } from "@/types/recipeform.types"

type MoleculeIngredientInputProps = {
    ingredient: IngredientField
    onChange: (changes: Partial<IngredientField>) => void
    onRemove: () => void
}

export type {
    MoleculeIngredientInputProps,
}
