// Les 5 categories du catalogue. Ajouter une valeur ici fait signaler par
// TypeScript tous les Record<Category, ...> a completer.
type Category = "entree" | "soupe" | "plat" | "dessert" | "petit-dejeuner"

type Difficulty = "facile" | "moyen" | "difficile"

type Ingredient = {
    name: string
    quantity: number
    unit: string
}

type Recipe = {
    readonly id: string
    title: string
    category: Category
    difficulty: Difficulty
    durationMin: number
    servings: number
    image: string
    ingredients: Ingredient[]
    steps: string[]
}

// Donnees du formulaire : l'identifiant est cree par le store
type RecipeInput = Omit<Recipe, "id">

export type {
    Category,
    Difficulty,
    Ingredient,
    Recipe,
    RecipeInput,
}
