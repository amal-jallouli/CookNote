import { useEffect, useState } from "react"
import { Alert, Image, StyleSheet, View } from "react-native"
import AtomBadge from "@/components/atoms/AtomBadge"
import AtomButton from "@/components/atoms/AtomButton"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeRecipeQr from "@/components/molecules/MoleculeRecipeQr"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import MoleculeStepper from "@/components/molecules/MoleculeStepper"
import AppLayout from "@/components/templates/AppLayout"
import type { DiscoverStackScreenProps, MyRecipesStackScreenProps } from "@/navigation/types"
import { useFavoritesStore, useIsFavorite } from "@/store/useFavoritesStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { useShoppingStore } from "@/store/useShoppingStore"
import { spacing } from "@/theme"
import type { Recipe } from "@/types/recipe.types"
import { categoryLabels, difficultyLabels } from "@/utils/labels"
import { getRecipeImage } from "@/utils/recipeImages"
import { scaleQuantity } from "@/utils/scaleQuantity"

const MIN_SERVINGS = 1
const MAX_SERVINGS = 8

// Le meme ecran est utilise dans deux Stacks
type RecipeDetailScreenProps =
    | DiscoverStackScreenProps<"RecipeDetail">
    | MyRecipesStackScreenProps<"RecipeDetail">

function RecipeDetailScreen(props: RecipeDetailScreenProps) {
    const { navigation, route } = props
    const { id } = route.params
    const detail = useRecipesStore((state) => state.details[id])
    const loadRecipe = useRecipesStore((state) => state.loadRecipe)
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)
    const addFromRecipe = useShoppingStore((state) => state.addFromRecipe)
    const isFavorite = useIsFavorite(id)
    // null : l'utilisateur n'a pas encore change le nombre de personnes
    const [selectedServings, setSelectedServings] = useState<number | null>(null)
    const [isQrVisible, setIsQrVisible] = useState(false)

    useEffect(() => {
        void loadRecipe(id)
    }, [id, loadRecipe])

    const onAddToShopping = (recipe: Recipe, servings: number) => {
        addFromRecipe(recipe, servings)
        Alert.alert("Liste de courses", "Les ingrédients ont été ajoutés à votre liste.")
    }

    const renderContent = () => {
        if (detail?.status === "error") {
            return <MoleculeStateMessage
                type="error"
                message={detail.error}
                onRetry={() => loadRecipe(id)}
            />
        }
        if (detail === undefined || detail.recipe === null) {
            return <MoleculeStateMessage type="loading" />
        }

        const { recipe } = detail
        const servings = selectedServings ?? recipe.servings
        return <>
            <Image source={getRecipeImage(recipe.image)} style={styles.image} resizeMode="cover" />
            <View style={styles.titleRow}>
                <AtomText text={recipe.title} variant="title" style={styles.title} />
                <AtomIconButton
                    icon={isFavorite ? "heart" : "heart-outline"}
                    accessibilityLabel={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                    color="danger"
                    size={32}
                    onPress={() => toggleFavorite(recipe.id)}
                />
            </View>
            <View style={styles.badges}>
                <AtomBadge text={categoryLabels[recipe.category]} />
                <AtomBadge text={difficultyLabels[recipe.difficulty]} />
                <AtomBadge text={`${recipe.durationMin} min`} />
            </View>
            <MoleculeStepper
                label="Nombre de personnes"
                value={servings}
                min={MIN_SERVINGS}
                max={MAX_SERVINGS}
                onChange={setSelectedServings}
            />
            <AtomText text="Ingrédients" variant="subtitle" />
            {recipe.ingredients.map((ingredient, index) => <AtomText
                key={index}
                text={`• ${ingredient.name} : ${scaleQuantity(ingredient.quantity, recipe.servings, servings)} ${ingredient.unit}`}
            />)}
            <AtomButton
                text="Ajouter à ma liste de courses"
                onPress={() => onAddToShopping(recipe, servings)}
            />
            <AtomButton
                text={isQrVisible ? "Masquer le QR code" : "Afficher le QR code"}
                type="secondary"
                onPress={() => setIsQrVisible(!isQrVisible)}
            />
            {isQrVisible && <MoleculeRecipeQr recipeId={recipe.id} />}
            <AtomText text="Étapes" variant="subtitle" />
            {recipe.steps.map((step, index) => <AtomText key={index} text={`${index + 1}. ${step}`} />)}
        </>
    }

    return <AppLayout title="Recette" onBack={() => navigation.goBack()} safeEdges={["top"]}>
        {renderContent()}
    </AppLayout>
}

const styles = StyleSheet.create({
    image: {
        width: "100%",
        height: 220,
        borderRadius: 12,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
    },
    title: {
        flex: 1,
    },
    badges: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm,
    },
})

export default RecipeDetailScreen
