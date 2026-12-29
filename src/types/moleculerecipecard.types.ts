import type { ImageSourcePropType } from "react-native"
import type { Recipe } from "@/types/recipe.types"

type MoleculeRecipeCardProps = {
    recipe: Recipe
    imageSource: ImageSourcePropType
    onPress: (id: Recipe["id"]) => void
}

export type {
    MoleculeRecipeCardProps,
}
