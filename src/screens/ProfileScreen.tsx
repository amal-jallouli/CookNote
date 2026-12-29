import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeSwitchRow from "@/components/molecules/MoleculeSwitchRow"
import AppLayout from "@/components/templates/AppLayout"
import type { RootStackScreenProps } from "@/navigation/types"
import { useAuthStore, useCurrentUser } from "@/store/useAuthStore"
import { useFavoriteIds } from "@/store/useFavoritesStore"
import { useAverageRating, useJournalEntries } from "@/store/useJournalStore"
import { usePersonalRecipes, useRecipesStore } from "@/store/useRecipesStore"
import { useTheme } from "@/theme/ThemeContext"

function ProfileScreen(props: RootStackScreenProps<"Profile">) {
    const { navigation } = props
    const user = useCurrentUser()
    const logout = useAuthStore((state) => state.logout)
    const { theme, toggleTheme } = useTheme()
    const favoritesCount = useFavoriteIds().length
    const personalCount = usePersonalRecipes().length
    const entriesCount = useJournalEntries().length
    const averageRating = useAverageRating()
    const simulateErrors = useRecipesStore((state) => state.simulateErrors)
    const setSimulateErrors = useRecipesStore((state) => state.setSimulateErrors)

    return <AppLayout title="Profil" onBack={() => navigation.goBack()}>
        <AtomText text={user?.name} variant="title" position="center" />

        <AtomText text="Statistiques" variant="subtitle" />
        <AtomText text={`Favoris : ${favoritesCount}`} />
        <AtomText text={`Recettes créées : ${personalCount}`} />
        <AtomText text={`Plats réalisés : ${entriesCount}`} />
        <AtomText text={`Note moyenne : ${averageRating === null ? "—" : `${averageRating.toFixed(1)} / 5`}`} />

        <AtomText text="Réglages" variant="subtitle" />
        <MoleculeSwitchRow label="Thème sombre" value={theme === "dark"} onValueChange={toggleTheme} />
        <MoleculeSwitchRow
            label="Simuler des erreurs"
            value={simulateErrors}
            onValueChange={() => setSimulateErrors(!simulateErrors)}
        />

        <AtomButton type="danger" text="Se déconnecter" onPress={logout} />
    </AppLayout>
}

export default ProfileScreen
