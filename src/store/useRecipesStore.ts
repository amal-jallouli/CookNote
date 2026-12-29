import { useMemo } from "react"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { recipeRepository } from "@/repositories/recipeRepository"
import { zustandStorage } from "@/store/storage"
import { useAuthStore, useCurrentUserId } from "@/store/useAuthStore"
import type { Recipe } from "@/types/recipe.types"
import type { RecipeDetail, RecipesActions, RecipesState, RequestState } from "@/types/recipesstore.types"
import { createId } from "@/utils/createId"
import { removeUser } from "@/utils/removeUser"

const idle: RequestState = { status: "idle", error: "" }
const loading: RequestState = { status: "loading", error: "" }
const success: RequestState = { status: "success", error: "" }

// Reference stable : evite un nouveau rendu quand l'utilisateur n'a rien cree
const noRecipes: Recipe[] = []

function toErrorRequest(error: unknown): RequestState {
    return {
        status: "error",
        error: error instanceof Error ? error.message : "Une erreur est survenue",
    }
}

const useRecipesStore = create<RecipesState & RecipesActions>()(
    persist(
        (set, get) => {
            // Applique une modification aux recettes de l'utilisateur connecte
            const updatePersonal = (update: (recipes: Recipe[]) => Recipe[]) => {
                const userId = useAuthStore.getState().currentUserId
                if (userId === null) return
                set((state) => ({
                    personalRecipes: {
                        ...state.personalRecipes,
                        [userId]: update(state.personalRecipes[userId] ?? []),
                    },
                }))
            }

            return {
                catalogue: [],
                catalogueRequest: idle,
                dailyRecipe: null,
                dailyRequest: idle,
                categoryRecipes: [],
                categoryRequest: idle,
                searchResults: [],
                searchRequest: idle,
                details: {},
                personalRecipes: {},
                simulateErrors: false,
                loadCatalogue: async () => {
                    set({ catalogueRequest: loading })
                    try {
                        // Deux requetes independantes lancees en parallele
                        const [catalogue, dailyRecipe] = await Promise.all([
                            recipeRepository.getAll(),
                            recipeRepository.getRandom(),
                        ])
                        set({
                            catalogue,
                            dailyRecipe,
                            catalogueRequest: success,
                            dailyRequest: success,
                        })
                    } catch (error) {
                        set({ catalogueRequest: toErrorRequest(error) })
                    }
                },
                drawDailyRecipe: async () => {
                    set({ dailyRequest: loading })
                    try {
                        const dailyRecipe = await recipeRepository.getRandom()
                        set({ dailyRecipe, dailyRequest: success })
                    } catch (error) {
                        set({ dailyRequest: toErrorRequest(error) })
                    }
                },
                loadCategory: async (category) => {
                    set({ categoryRecipes: [], categoryRequest: loading })
                    try {
                        const categoryRecipes = await recipeRepository.getByCategory(category)
                        set({ categoryRecipes, categoryRequest: success })
                    } catch (error) {
                        set({ categoryRequest: toErrorRequest(error) })
                    }
                },
                searchRecipes: async (text) => {
                    // L'objet sert de jeton : une reponse en retard est ignoree
                    const request: RequestState = { ...loading }
                    set({ searchRequest: request })
                    try {
                        const searchResults = await recipeRepository.search(text)
                        if (get().searchRequest !== request) return
                        set({ searchResults, searchRequest: success })
                    } catch (error) {
                        if (get().searchRequest !== request) return
                        set({ searchRequest: toErrorRequest(error) })
                    }
                },
                loadRecipe: async (id) => {
                    const setDetail = (request: RequestState, recipe: Recipe | null) => {
                        const detail: RecipeDetail = { ...request, recipe }
                        set((state) => ({ details: { ...state.details, [id]: detail } }))
                        return detail
                    }

                    // Une recette personnelle est deja dans le store
                    const userId = useAuthStore.getState().currentUserId
                    const personal = userId === null
                        ? undefined
                        : get().personalRecipes[userId]?.find((item) => item.id === id)
                    if (personal !== undefined) return setDetail(success, personal)

                    setDetail(loading, null)
                    try {
                        return setDetail(success, await recipeRepository.getById(id))
                    } catch (error) {
                        return setDetail(toErrorRequest(error), null)
                    }
                },
                addRecipe: (input) => {
                    const id = createId()
                    updatePersonal((recipes) => [...recipes, { ...input, id }])
                    return id
                },
                updateRecipe: (id, input) =>
                    updatePersonal((recipes) => recipes.map((item) => (
                        item.id === id ? { ...input, id } : item
                    ))),
                deleteRecipe: (id) =>
                    updatePersonal((recipes) => recipes.filter((item) => item.id !== id)),
                setSimulateErrors: (enabled) => {
                    recipeRepository.setSimulateErrors(enabled)
                    set({ simulateErrors: enabled })
                },
                deleteUserData: (userId) => set((state) => ({
                    personalRecipes: removeUser(state.personalRecipes, userId),
                })),
            }
        },
        {
            name: "recipes",
            storage: createJSONStorage(() => zustandStorage),
            // Le catalogue vient du JSON : seules les recettes personnelles sont sauvegardees
            partialize: (state) => ({ personalRecipes: state.personalRecipes }),
        },
    ),
)

function usePersonalRecipes(): Recipe[] {
    const userId = useCurrentUserId()
    return useRecipesStore((state) => (
        userId === null ? noRecipes : state.personalRecipes[userId] ?? noRecipes
    ))
}

// Valeur derivee : catalogue + recettes personnelles
function useAllRecipes(): Recipe[] {
    const catalogue = useRecipesStore((state) => state.catalogue)
    const personalRecipes = usePersonalRecipes()
    return useMemo(() => [...catalogue, ...personalRecipes], [catalogue, personalRecipes])
}

export {
    useAllRecipes,
    usePersonalRecipes,
    useRecipesStore,
}
