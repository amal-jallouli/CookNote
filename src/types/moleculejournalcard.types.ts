import type { JournalEntry } from "@/types/journal.types"

type MoleculeJournalCardProps = {
    entry: JournalEntry
    onPress: (id: JournalEntry["id"]) => void
}

export type {
    MoleculeJournalCardProps,
}
