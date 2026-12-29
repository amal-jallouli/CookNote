import { useEffect, useState } from "react"
import { useAuthStore } from "@/store/useAuthStore"
import { useFavoritesStore } from "@/store/useFavoritesStore"
import { useJournalStore } from "@/store/useJournalStore"
import { useRecipesStore } from "@/store/useRecipesStore"
import { useShoppingStore } from "@/store/useShoppingStore"

const stores = [
    useAuthStore,
    useRecipesStore,
    useFavoritesStore,
    useShoppingStore,
    useJournalStore,
]

function areStoresHydrated(): boolean {
    return stores.every((store) => store.persist.hasHydrated())
}

// Vrai quand les 5 stores ont ete restaures depuis MMKV
function useStoresHydrated(): boolean {
    const [hydrated, setHydrated] = useState(areStoresHydrated)

    useEffect(() => {
        const update = () => setHydrated(areStoresHydrated())
        const unsubscribes = stores.map((store) => store.persist.onFinishHydration(update))
        // La rehydratation a pu se terminer avant l'abonnement
        update()
        return () => unsubscribes.forEach((unsubscribe) => unsubscribe())
    }, [])

    return hydrated
}

export {
    useStoresHydrated,
}
