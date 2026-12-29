import { useCallback, useEffect, useMemo, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useShallow } from "zustand/react/shallow"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeChoiceGroup from "@/components/molecules/MoleculeChoiceGroup"
import MoleculeRecipeCard from "@/components/molecules/MoleculeRecipeCard"
import MoleculeSearchBar from "@/components/molecules/MoleculeSearchBar"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismCategoryGrid from "@/components/organisms/OrganismCategoryGrid"
import OrganismRecipeList from "@/components/organisms/OrganismRecipeList"
import AppLayout from "@/components/templates/AppLayout"
import { useDebounce } from "@/hooks/useDebounce"
import type { DiscoverStackScreenProps } from "@/navigation/types"
import { useRecipesStore } from "@/store/useRecipesStore"
import { spacing } from "@/theme"
import type { Choice } from "@/types/moleculechoicegroup.types"
import type { Difficulty, Recipe } from "@/types/recipe.types"
import { categories } from "@/utils/guards"
import { difficultyLabels } from "@/utils/labels"
import { getRecipeImage } from "@/utils/recipeImages"

type DifficultyFilter = Difficulty | "toutes"
type DurationFilter = "toutes" | "15" | "30" | "60"

const difficultyChoices: readonly Choice<DifficultyFilter>[] = [
    { value: "toutes", label: "Toutes" },
    { value: "facile", label: difficultyLabels.facile },
    { value: "moyen", label: difficultyLabels.moyen },
    { value: "difficile", label: difficultyLabels.difficile },
]

const durationChoices: readonly Choice<DurationFilter>[] = [
    { value: "toutes", label: "Toutes" },
    { value: "15", label: "≤ 15 min" },
    { value: "30", label: "≤ 30 min" },
    { value: "60", label: "≤ 60 min" },
]

function DiscoverScreen(props: DiscoverStackScreenProps<"Discover">) {
    const { navigation } = props
    const store = useRecipesStore(useShallow((state) => ({
        catalogue: state.catalogue,
        catalogueRequest: state.catalogueRequest,
        dailyRecipe: state.dailyRecipe,
        dailyRequest: state.dailyRequest,
        searchResults: state.searchResults,
        searchRequest: state.searchRequest,
        loadCatalogue: state.loadCatalogue,
        drawDailyRecipe: state.drawDailyRecipe,
        searchRecipes: state.searchRecipes,
    })))
    const { loadCatalogue, searchRecipes } = store
    const [search, setSearch] = useState("")
    const [difficulty, setDifficulty] = useState<DifficultyFilter>("toutes")
    const [duration, setDuration] = useState<DurationFilter>("toutes")

    const text = search.trim()
    const debouncedText = useDebounce(text)

    useEffect(() => {
        void loadCatalogue()
    }, [loadCatalogue])

    useEffect(() => {
        if (debouncedText !== "") void searchRecipes(debouncedText)
    }, [debouncedText, searchRecipes])

    // Avec un texte : resultats du repository. Avec les filtres seuls : tout le catalogue.
    const source = text === "" ? store.catalogue : store.searchResults
    const filteredRecipes = useMemo(() => source.filter((recipe) =>
        (difficulty === "toutes" || recipe.difficulty === difficulty)
        && (duration === "toutes" || recipe.durationMin <= Number(duration)),
    ), [source, difficulty, duration])

    const isFiltering = text !== "" || difficulty !== "toutes" || duration !== "toutes"
    // Pendant le debounce, les resultats affiches seraient ceux de l'ancien texte
    const isSearchPending = text !== ""
        && (text !== debouncedText || store.searchRequest.status === "loading")

    // Meme reference a chaque rendu, pour que memo fonctionne sur les cartes
    const openRecipe = useCallback(
        (id: Recipe["id"]) => navigation.navigate("RecipeDetail", { id }),
        [navigation],
    )

    const renderDailyRecipe = () => {
        if (store.dailyRequest.status === "error") {
            return <MoleculeStateMessage
                type="error"
                message={store.dailyRequest.error}
                onRetry={store.drawDailyRecipe}
            />
        }
        if (store.dailyRecipe === null) return null
        return <MoleculeRecipeCard
            recipe={store.dailyRecipe}
            imageSource={getRecipeImage(store.dailyRecipe.image)}
            onPress={openRecipe}
        />
    }

    const filters = <View style={styles.section}>
        <MoleculeChoiceGroup
            label="Difficulté"
            choices={difficultyChoices}
            selected={difficulty}
            onSelect={setDifficulty}
        />
        <MoleculeChoiceGroup
            label="Durée maximale"
            choices={durationChoices}
            selected={duration}
            onSelect={setDuration}
        />
    </View>

    const renderContent = () => {
        if (store.catalogueRequest.status === "error") {
            return <MoleculeStateMessage
                type="error"
                message={store.catalogueRequest.error}
                onRetry={loadCatalogue}
            />
        }
        if (store.catalogueRequest.status !== "success") {
            return <MoleculeStateMessage type="loading" />
        }
        if (isSearchPending) return <MoleculeStateMessage type="loading" />
        if (text !== "" && store.searchRequest.status === "error") {
            return <MoleculeStateMessage
                type="error"
                message={store.searchRequest.error}
                onRetry={() => searchRecipes(debouncedText)}
            />
        }
        if (isFiltering) {
            return <OrganismRecipeList
                recipes={filteredRecipes}
                onSelect={openRecipe}
                emptyMessage="Aucune recette ne correspond à votre recherche"
                header={filters}
            />
        }
        return <OrganismCategoryGrid
            categories={categories}
            onSelect={(category) => navigation.navigate("Category", { category })}
            header={<View style={styles.section}>
                {filters}
                <AtomText text="Recette du jour" variant="subtitle" />
                {renderDailyRecipe()}
                <AtomButton
                    type="secondary"
                    text="Une autre recette"
                    onPress={store.drawDailyRecipe}
                    loading={store.dailyRequest.status === "loading"}
                />
                <AtomText text="Catégories" variant="subtitle" />
            </View>}
        />
    }

    return <AppLayout
        title="Découvrir"
        behavior="fixed"
        onProfile={() => navigation.navigate("Profile")}
        safeEdges={["top"]}
    >
        <View style={styles.search}>
            <MoleculeSearchBar
                value={search}
                onChangeText={setSearch}
                placeholder="Titre ou ingrédient"
            />
        </View>
        <View style={styles.content}>{renderContent()}</View>
    </AppLayout>
}

const styles = StyleSheet.create({
    search: {
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
    },
    content: {
        flex: 1,
    },
    section: {
        gap: spacing.md,
    },
})

export default DiscoverScreen
