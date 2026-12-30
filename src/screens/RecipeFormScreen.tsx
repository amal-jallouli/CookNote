import { useState } from "react"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeChoiceGroup from "@/components/molecules/MoleculeChoiceGroup"
import MoleculeIngredientInput from "@/components/molecules/MoleculeIngredientInput"
import MoleculeInput from "@/components/molecules/MoleculeInput"
import MoleculePhotoField from "@/components/molecules/MoleculePhotoField"
import MoleculeStepInput from "@/components/molecules/MoleculeStepInput"
import MoleculeStepper from "@/components/molecules/MoleculeStepper"
import AppLayout from "@/components/templates/AppLayout"
import { usePhoto } from "@/hooks/usePhoto"
import type { MyRecipesStackScreenProps } from "@/navigation/types"
import { usePersonalRecipes, useRecipesStore } from "@/store/useRecipesStore"
import type { IngredientField, RecipeFormState } from "@/types/recipeform.types"
import { categories, difficulties } from "@/utils/guards"
import { categoryLabels, difficultyLabels } from "@/utils/labels"
import {
    createFormState,
    createIngredientField,
    createStepField,
    isFormValid,
    toRecipeInput,
    validateForm,
} from "@/utils/recipeForm"

const categoryChoices = categories.map((value) => ({ value, label: categoryLabels[value] }))
const difficultyChoices = difficulties.map((value) => ({ value, label: difficultyLabels[value] }))

function RecipeFormScreen(props: MyRecipesStackScreenProps<"RecipeForm">) {
    const { navigation, route } = props
    const id = route.params?.id
    const recipe = usePersonalRecipes().find((item) => item.id === id)
    const addRecipe = useRecipesStore((state) => state.addRecipe)
    const updateRecipe = useRecipesStore((state) => state.updateRecipe)
    const [state, setState] = useState<RecipeFormState>(() => createFormState(recipe))
    const { photoUri, photoError, chooseFromGallery } = usePhoto(recipe?.image ?? "", route.params?.photoPath)
    const [isSubmitted, setIsSubmitted] = useState(false)
    // La photo est obligatoire : le message disparait des qu'une photo est ajoutee
    const missingPhotoError = isSubmitted && photoUri === ""
        ? "Prenez une photo ou choisissez-en une dans la galerie"
        : ""

    const onChangeIngredient = (key: number, changes: Partial<IngredientField>) => {
        setState((current) => ({
            ...current,
            ingredients: current.ingredients.map((item) => (
                item.key === key ? { ...item, ...changes, error: "" } : item
            )),
        }))
    }

    const onChangeStep = (key: number, value: string) => {
        setState((current) => ({
            ...current,
            steps: current.steps.map((item) => (item.key === key ? { ...item, value } : item)),
            stepsError: "",
        }))
    }

    const onSubmit = () => {
        const validatedState = validateForm(state)
        setState(validatedState)
        setIsSubmitted(true)
        if (!isFormValid(validatedState) || photoUri === "") return

        const input = toRecipeInput(validatedState, photoUri)
        if (id === undefined) {
            navigation.replace("RecipeDetail", { id: addRecipe(input) })
            return
        }
        updateRecipe(id, input)
        navigation.replace("RecipeDetail", { id })
    }

    return <AppLayout
        title={id === undefined ? "Nouvelle recette" : "Modifier la recette"}
        onBack={() => navigation.goBack()}
        safeEdges={["top"]}
    >
        <MoleculeInput
            label="Titre"
            value={state.title.value}
            onChangeText={(value) => setState((current) => ({ ...current, title: { value, error: "" } }))}
            error={state.title.error}
        />
        <MoleculeChoiceGroup
            label="Catégorie"
            choices={categoryChoices}
            selected={state.category}
            onSelect={(category) => setState((current) => ({ ...current, category }))}
        />
        <MoleculeChoiceGroup
            label="Difficulté"
            choices={difficultyChoices}
            selected={state.difficulty}
            onSelect={(difficulty) => setState((current) => ({ ...current, difficulty }))}
        />
        <MoleculeInput
            label="Durée (minutes)"
            value={state.duration.value}
            onChangeText={(value) => setState((current) => ({ ...current, duration: { value, error: "" } }))}
            error={state.duration.error}
            keyboardType="number-pad"
        />
        <MoleculeStepper
            label="Nombre de personnes"
            value={state.servings}
            min={1}
            max={8}
            onChange={(servings) => setState((current) => ({ ...current, servings }))}
        />

        <AtomText text="Ingrédients" variant="subtitle" />
        {state.ingredients.map((ingredient) => <MoleculeIngredientInput
            key={ingredient.key}
            ingredient={ingredient}
            onChange={(changes) => onChangeIngredient(ingredient.key, changes)}
            onRemove={() => setState((current) => ({
                ...current,
                ingredients: current.ingredients.filter((item) => item.key !== ingredient.key),
            }))}
        />)}
        <AtomText text={state.ingredientsError} variant="caption" color="danger" />
        <AtomButton
            type="secondary"
            text="Ajouter un ingrédient"
            onPress={() => setState((current) => ({
                ...current,
                ingredients: [...current.ingredients, createIngredientField()],
                ingredientsError: "",
            }))}
        />

        <AtomText text="Étapes" variant="subtitle" />
        {state.steps.map((step, index) => <MoleculeStepInput
            key={step.key}
            label={`Étape ${index + 1}`}
            value={step.value}
            onChangeText={(value) => onChangeStep(step.key, value)}
            onRemove={() => setState((current) => ({
                ...current,
                steps: current.steps.filter((item) => item.key !== step.key),
            }))}
        />)}
        <AtomText text={state.stepsError} variant="caption" color="danger" />
        <AtomButton
            type="secondary"
            text="Ajouter une étape"
            onPress={() => setState((current) => ({
                ...current,
                steps: [...current.steps, createStepField()],
            }))}
        />

        <MoleculePhotoField
            photoUri={photoUri}
            error={photoError || missingPhotoError}
            onCamera={() => navigation.navigate("Camera", { target: "RecipeForm" })}
            onGallery={chooseFromGallery}
        />
        {(!isFormValid(state) || missingPhotoError !== "") && <AtomText
            text="Corrigez les champs en rouge avant d'enregistrer"
            color="danger"
            position="center"
        />}
        <AtomButton text="Enregistrer" onPress={onSubmit} />
    </AppLayout>
}

export default RecipeFormScreen
