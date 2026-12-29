import type { ShoppingItem } from "@/types/shopping.types"
import { mergeShoppingItems } from "@/utils/mergeShoppingItems"

const onion: ShoppingItem = {
    id: "1",
    name: "Oignon",
    quantity: 1,
    unit: "pièce",
    recipeId: "r-001",
    recipeTitle: "Pâtes au thon",
    checked: false,
}

describe("mergeShoppingItems", () => {
    it("additionne les quantités dans la même recette", () => {
        const result = mergeShoppingItems([onion, { ...onion, id: "2", quantity: 2 }])
        expect(result).toEqual([{ ...onion, quantity: 3 }])
    })

    it("regroupe à part un ingrédient commun à deux recettes", () => {
        const result = mergeShoppingItems([onion, { ...onion, id: "2", recipeId: "r-002" }])
        expect(result).toHaveLength(1)
        expect(result[0]?.recipeTitle).toBe("Commun à plusieurs recettes")
    })

    it("ne fusionne pas deux unités différentes", () => {
        expect(mergeShoppingItems([onion, { ...onion, id: "2", unit: "g" }])).toHaveLength(2)
    })

    it("ne fusionne pas avec un article déjà acheté", () => {
        expect(mergeShoppingItems([{ ...onion, checked: true }, { ...onion, id: "2" }])).toHaveLength(2)
    })
})
