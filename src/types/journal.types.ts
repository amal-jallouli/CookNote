import type { Recipe } from "@/types/recipe.types"

type Rating = 1 | 2 | 3 | 4 | 5

type JournalEntry = {
    readonly id: string
    recipeId: Recipe["id"]
    recipeTitle: string
    photoUri: string
    // Date au format ISO : une chaine se sauvegarde telle quelle en JSON
    date: string
    rating: Rating
    comment: string
}

type JournalEntryInput = Omit<JournalEntry, "id">

export type {
    JournalEntry,
    JournalEntryInput,
    Rating,
}
