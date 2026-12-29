import type { FieldState } from "@/types/form.types"
import type { Category, Difficulty } from "@/types/recipe.types"

// key : identifiant stable de la ligne pour React, meme apres une suppression
type IngredientField = {
    key: number
    name: string
    quantity: string
    unit: string
    error: string
}

type StepField = {
    key: number
    value: string
}

type RecipeFormState = {
    title: FieldState
    category: Category
    difficulty: Difficulty
    duration: FieldState
    servings: number
    ingredients: IngredientField[]
    ingredientsError: string
    steps: StepField[]
    stepsError: string
}

export type {
    IngredientField,
    RecipeFormState,
    StepField,
}
