import type { ShoppingItem } from "@/types/shopping.types"

type MoleculeShoppingItemProps = {
    item: ShoppingItem
    onToggle: (id: ShoppingItem["id"]) => void
}

export type {
    MoleculeShoppingItemProps,
}
