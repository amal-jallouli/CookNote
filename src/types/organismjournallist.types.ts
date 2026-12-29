import type { JournalEntry } from "@/types/journal.types"

type OrganismJournalListProps = {
    entries: readonly JournalEntry[]
    onSelect: (id: JournalEntry["id"]) => void
}

export type {
    OrganismJournalListProps,
}
