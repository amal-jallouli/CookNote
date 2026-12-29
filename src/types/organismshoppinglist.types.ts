import type { ShoppingItem } from "@/types/shopping.types"

type ShoppingSection = {
    // Identifiant de la recette : deux recettes peuvent avoir le meme titre
    key: string
    title: string
    data: ShoppingItem[]
}

type OrganismShoppingListProps = {
    sections: ShoppingSection[]
    onToggle: (id: ShoppingItem["id"]) => void
}

export type {
    OrganismShoppingListProps,
    ShoppingSection,
}
