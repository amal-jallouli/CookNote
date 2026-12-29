import { useEffect } from "react"
import { useShallow } from "zustand/react/shallow"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import OrganismRecipeList from "@/components/organisms/OrganismRecipeList"
import AppLayout from "@/components/templates/AppLayout"
import type { DiscoverStackScreenProps } from "@/navigation/types"
import { useRecipesStore } from "@/store/useRecipesStore"
import { categoryLabels } from "@/utils/labels"

function CategoryScreen(props: DiscoverStackScreenProps<"Category">) {
    const { navigation, route } = props
    const { category } = route.params
    const { categoryRecipes, categoryRequest, loadCategory } = useRecipesStore(useShallow((state) => ({
        categoryRecipes: state.categoryRecipes,
        categoryRequest: state.categoryRequest,
        loadCategory: state.loadCategory,
    })))

    useEffect(() => {
        void loadCategory(category)
    }, [category, loadCategory])

    const renderContent = () => {
        if (categoryRequest.status === "error") {
            return <MoleculeStateMessage
                type="error"
                message={categoryRequest.error}
                onRetry={() => loadCategory(category)}
            />
        }
        if (categoryRequest.status !== "success") return <MoleculeStateMessage type="loading" />
        return <OrganismRecipeList
            recipes={categoryRecipes}
            onSelect={(id) => navigation.navigate("RecipeDetail", { id })}
            emptyMessage="Aucune recette dans cette catégorie"
        />
    }

    return <AppLayout
        title={categoryLabels[category]}
        behavior="fixed"
        onBack={() => navigation.goBack()}
        safeEdges={["top"]}
    >
        {renderContent()}
    </AppLayout>
}

export default CategoryScreen
