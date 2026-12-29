import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { zustandStorage } from "@/store/storage"
import { useAuthStore, useCurrentUserId } from "@/store/useAuthStore"
import type { JournalEntry } from "@/types/journal.types"
import type { JournalActions, JournalState } from "@/types/journalstore.types"
import { createId } from "@/utils/createId"
import { removeUser } from "@/utils/removeUser"

const noEntries: JournalEntry[] = []

const useJournalStore = create<JournalState & JournalActions>()(
    persist(
        (set) => ({
            entries: {},
            addEntry: (input) => {
                const userId = useAuthStore.getState().currentUserId
                if (userId === null) return
                const entry: JournalEntry = { ...input, id: createId() }
                set((state) => ({
                    entries: {
                        ...state.entries,
                        // La plus recente en premier
                        [userId]: [entry, ...(state.entries[userId] ?? [])],
                    },
                }))
            },
            deleteUserData: (userId) => set((state) => ({
                entries: removeUser(state.entries, userId),
            })),
        }),
        {
            name: "journal",
            storage: createJSONStorage(() => zustandStorage),
            partialize: (state) => ({ entries: state.entries }),
        },
    ),
)

function useJournalEntries(): JournalEntry[] {
    const userId = useCurrentUserId()
    return useJournalStore((state) => (
        userId === null ? noEntries : state.entries[userId] ?? noEntries
    ))
}

// Valeur derivee : moyenne des notes, ou null si le carnet est vide
function useAverageRating(): number | null {
    const entries = useJournalEntries()
    if (entries.length === 0) return null
    return entries.reduce((total, entry) => total + entry.rating, 0) / entries.length
}

export {
    useAverageRating,
    useJournalEntries,
    useJournalStore,
}
