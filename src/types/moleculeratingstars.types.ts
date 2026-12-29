import type { Rating } from "@/types/journal.types"

type MoleculeRatingStarsProps = {
    rating: number
    // Sans onChange, la note est seulement affichee
    onChange?: (rating: Rating) => void
}

export type {
    MoleculeRatingStarsProps,
}
