import type { Recipe, RecipeInput } from "@/types/recipe.types"
import type { IngredientField, RecipeFormState, StepField } from "@/types/recipeform.types"
import { DEFAULT_UNIT } from "@/utils/units"
import {
    parsePositiveNumber,
    validatePositiveInteger,
    validatePositiveNumber,
    validateRequired,
} from "@/utils/validators"

let nextKey = 0

function createKey(): number {
    nextKey += 1
    return nextKey
}

function createIngredientField(): IngredientField {
    return { key: createKey(), name: "", quantity: "", unit: DEFAULT_UNIT, error: "" }
}

function createStepField(value = ""): StepField {
    return { key: createKey(), value }
}

// Sans recette : formulaire vide. Avec une recette : formulaire de modification.
function createFormState(recipe?: Recipe): RecipeFormState {
    return {
        title: { value: recipe?.title ?? "", error: "" },
        category: recipe?.category ?? "plat",
        difficulty: recipe?.difficulty ?? "facile",
        duration: { value: recipe === undefined ? "" : String(recipe.durationMin), error: "" },
        servings: recipe?.servings ?? 2,
        ingredients: recipe?.ingredients.map((ingredient) => ({
            ...createIngredientField(),
            ...ingredient,
            quantity: String(ingredient.quantity),
        })) ?? [createIngredientField()],
        ingredientsError: "",
        steps: recipe?.steps.map(createStepField) ?? [createStepField()],
        stepsError: "",
    }
}

function validateIngredient(ingredient: IngredientField): string {
    return validateRequired(ingredient.name, "Le nom de l'ingrédient est obligatoire")
        || validatePositiveNumber(ingredient.quantity)
}

// Renvoie le meme formulaire avec les messages d'erreur remplis
function validateForm(state: RecipeFormState): RecipeFormState {
    return {
        ...state,
        title: { ...state.title, error: validateRequired(state.title.value, "Le titre est obligatoire") },
        duration: { ...state.duration, error: validatePositiveInteger(state.duration.value) },
        ingredients: state.ingredients.map((ingredient) => ({
            ...ingredient,
            error: validateIngredient(ingredient),
        })),
        ingredientsError: state.ingredients.length === 0 ? "Ajoutez au moins 1 ingrédient" : "",
        stepsError: state.steps.some((step) => step.value.trim() !== "") ? "" : "Ajoutez au moins 1 étape",
    }
}

function isFormValid(state: RecipeFormState): boolean {
    return state.title.error === ""
        && state.duration.error === ""
        && state.ingredientsError === ""
        && state.stepsError === ""
        && state.ingredients.every((ingredient) => ingredient.error === "")
}

function toRecipeInput(state: RecipeFormState, image: string): RecipeInput {
    return {
        title: state.title.value.trim(),
        category: state.category,
        difficulty: state.difficulty,
        durationMin: Number(state.duration.value),
        servings: state.servings,
        image,
        ingredients: state.ingredients.map((ingredient) => ({
            name: ingredient.name.trim(),
            quantity: parsePositiveNumber(ingredient.quantity) ?? 0,
            unit: ingredient.unit.trim(),
        })),
        // Une ligne d'etape laissee vide est ignoree
        steps: state.steps.map((step) => step.value.trim()).filter((step) => step !== ""),
    }
}

export {
    createFormState,
    createIngredientField,
    createStepField,
    isFormValid,
    toRecipeInput,
    validateForm,
}
