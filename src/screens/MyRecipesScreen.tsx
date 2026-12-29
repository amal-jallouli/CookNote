import { useCallback, useMemo, useState } from "react"
import { Alert, StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import MoleculeChoiceGroup from "@/components/molecules/MoleculeChoiceGroup"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismRecipeList from "@/components/organisms/OrganismRecipeList"
import AppLayout from "@/components/templates/AppLayout"
import type { MyRecipesStackScreenProps } from "@/navigation/types"
import { useFavoriteIds, useFavoritesStore } from "@/store/useFavoritesStore"
import { useAllRecipes, usePersonalRecipes, useRecipesStore } from "@/store/useRecipesStore"
import { spacing } from "@/theme"
import type { Choice } from "@/types/moleculechoicegroup.types"
import type { Recipe } from "@/types/recipe.types"

type Segment = "favorites" | "personal"

const segments: readonly Choice<Segment>[] = [
    { value: "favorites", label: "Favoris" },
    { value: "personal", label: "Créées par moi" },
]

function MyRecipesScreen(props: MyRecipesStackScreenProps<"MyRecipes">) {
    const { navigation } = props
    const catalogueRequest = useRecipesStore((state) => state.catalogueRequest)
    const loadCatalogue = useRecipesStore((state) => state.loadCatalogue)
    const deleteRecipe = useRecipesStore((state) => state.deleteRecipe)
    const removeFavorite = useFavoritesStore((state) => state.removeFavorite)
    const favoriteIds = useFavoriteIds()
    const allRecipes = useAllRecipes()
    const personalRecipes = usePersonalRecipes()
    const [segment, setSegment] = useState<Segment>("favorites")

    const favoriteRecipes = useMemo(
        () => allRecipes.filter((recipe) => favoriteIds.includes(recipe.id)),
        [allRecipes, favoriteIds],
    )

    // Meme reference a chaque rendu, pour que memo fonctionne sur les cartes
    const openRecipe = useCallback(
        (id: Recipe["id"]) => navigation.navigate("RecipeDetail", { id }),
        [navigation],
    )

    const onDelete = (recipe: Recipe) => {
        Alert.alert("Supprimer la recette", `Voulez-vous supprimer « ${recipe.title} » ?`, [
            { text: "Annuler", style: "cancel" },
            {
                text: "Supprimer",
                style: "destructive",
                onPress: () => {
                    deleteRecipe(recipe.id)
                    removeFavorite(recipe.id)
                },
            },
        ])
    }

    const renderContent = () => {
        if (segment === "personal") {
            return <OrganismRecipeList
                recipes={personalRecipes}
                onSelect={openRecipe}
                emptyMessage="Vous n'avez pas encore créé de recette"
                onEdit={(recipe) => navigation.navigate("RecipeForm", { id: recipe.id })}
                onDelete={onDelete}
            />
        }
        // Les favoris du catalogue ont besoin du catalogue pour etre affiches
        if (catalogueRequest.status === "error") {
            return <MoleculeStateMessage
                type="error"
                message={catalogueRequest.error}
                onRetry={loadCatalogue}
            />
        }
        if (catalogueRequest.status !== "success") return <MoleculeStateMessage type="loading" />
        return <OrganismRecipeList
            recipes={favoriteRecipes}
            onSelect={openRecipe}
            emptyMessage="Vous n'avez pas encore de favori"
        />
    }

    return <AppLayout
        title="Mes recettes"
        behavior="fixed"
        onProfile={() => navigation.navigate("Profile")}
        safeEdges={["top"]}
    >
        <View style={styles.top}>
            <MoleculeChoiceGroup choices={segments} selected={segment} onSelect={setSegment} />
            {segment === "personal" && <AtomButton
                text="Créer une recette"
                onPress={() => navigation.navigate("RecipeForm")}
            />}
        </View>
        <View style={styles.content}>{renderContent()}</View>
    </AppLayout>
}

const styles = StyleSheet.create({
    top: {
        gap: spacing.md,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
    },
    content: {
        flex: 1,
    },
})

export default MyRecipesScreen
