import { useState } from "react"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeInput from "@/components/molecules/MoleculeInput"
import MoleculePhotoField from "@/components/molecules/MoleculePhotoField"
import MoleculeRatingStars from "@/components/molecules/MoleculeRatingStars"
import OrganismRecipePicker from "@/components/organisms/OrganismRecipePicker"
import AppLayout from "@/components/templates/AppLayout"
import { usePhoto } from "@/hooks/usePhoto"
import type { JournalStackScreenProps } from "@/navigation/types"
import { useJournalStore } from "@/store/useJournalStore"
import { useAllRecipes, useRecipesStore } from "@/store/useRecipesStore"
import type { FieldState } from "@/types/form.types"
import type { Rating } from "@/types/journal.types"
import type { Recipe } from "@/types/recipe.types"
import { formatDate, parseDate } from "@/utils/date"

type EntryErrors = {
    recipe: string
    photo: string
    rating: string
}

const noErrors: EntryErrors = { recipe: "", photo: "", rating: "" }

function NewJournalEntryScreen(props: JournalStackScreenProps<"NewJournalEntry">) {
    const { navigation, route } = props
    // La recette vient de la liste ou du scan : dans les deux cas, du parametre recipeId
    const recipeId = route.params?.recipeId ?? ""
    const recipes = useAllRecipes()
    const scannedRecipe = useRecipesStore((state) => state.details[recipeId]?.recipe)
    const recipe = recipes.find((item) => item.id === recipeId) ?? scannedRecipe
    const addEntry = useJournalStore((state) => state.addEntry)
    const { photoUri, photoError, chooseFromGallery } = usePhoto("", route.params?.photoPath)
    const [date, setDate] = useState<FieldState>(() => ({
        value: formatDate(new Date().toISOString()),
        error: "",
    }))
    const [rating, setRating] = useState<Rating | null>(null)
    const [comment, setComment] = useState("")
    const [errors, setErrors] = useState<EntryErrors>(noErrors)
    const [pickerVisible, setPickerVisible] = useState(false)

    const onSelectRecipe = (id: Recipe["id"]) => {
        navigation.setParams({ recipeId: id })
        setPickerVisible(false)
    }

    const onSubmit = () => {
        const isoDate = parseDate(date.value)
        setDate((current) => ({
            ...current,
            error: isoDate === null ? "Entrer une date valide (JJ/MM/AAAA)" : "",
        }))
        setErrors({
            recipe: recipe ? "" : "Choisissez une recette",
            photo: photoUri === "" ? "Ajoutez une photo" : "",
            rating: rating === null ? "Donnez une note de 1 à 5" : "",
        })
        if (!recipe || photoUri === "" || rating === null || isoDate === null) return

        addEntry({
            recipeId: recipe.id,
            recipeTitle: recipe.title,
            photoUri,
            date: isoDate,
            rating,
            comment: comment.trim(),
        })
        navigation.goBack()
    }

    return <AppLayout title="Nouvelle entrée" onBack={() => navigation.goBack()} safeEdges={["top"]}>
        <AtomText text="Recette réalisée" variant="label" />
        <AtomText text={recipe?.title ?? "Aucune recette choisie"} variant="subtitle" />
        <AtomText text={recipe ? "" : errors.recipe} variant="caption" color="danger" />
        <AtomButton
            type="secondary"
            text="Choisir dans la liste"
            onPress={() => setPickerVisible(true)}
        />
        <AtomButton
            type="secondary"
            text="Scanner un QR code"
            onPress={() => navigation.navigate("Scan")}
        />
        <MoleculePhotoField
            photoUri={photoUri}
            error={photoError || (photoUri === "" ? errors.photo : "")}
            onCamera={() => navigation.navigate("Camera", { target: "NewJournalEntry" })}
            onGallery={chooseFromGallery}
        />
        <MoleculeInput
            label="Date (JJ/MM/AAAA)"
            value={date.value}
            onChangeText={(value) => setDate({ value, error: "" })}
            error={date.error}
        />
        <AtomText text="Note" variant="label" />
        <MoleculeRatingStars rating={rating ?? 0} onChange={setRating} />
        <AtomText text={rating === null ? errors.rating : ""} variant="caption" color="danger" />
        <MoleculeInput label="Commentaire" value={comment} onChangeText={setComment} multiline />
        <AtomButton text="Enregistrer" onPress={onSubmit} />
        <OrganismRecipePicker
            visible={pickerVisible}
            recipes={recipes}
            onSelect={onSelectRecipe}
            onClose={() => setPickerVisible(false)}
        />
    </AppLayout>
}

export default NewJournalEntryScreen
