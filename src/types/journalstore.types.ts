import type { JournalEntry, JournalEntryInput } from "@/types/journal.types"
import type { UserId } from "@/types/user.types"

type JournalState = {
    entries: Record<UserId, JournalEntry[]>
}

type JournalActions = {
    addEntry: (input: JournalEntryInput) => void
    deleteUserData: (userId: UserId) => void
}

export type {
    JournalActions,
    JournalState,
}
