import { Alert } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeSwitchRow from "@/components/molecules/MoleculeSwitchRow"
import AppLayout from "@/components/templates/AppLayout"
import type { RootStackScreenProps } from "@/navigation/types"
import { useAuthStore, useCurrentUser } from "@/store/useAuthStore"
import { useFavoriteIds, useFavoritesStore } from "@/store/useFavoritesStore"
import { useAverageRating, useJournalEntries, useJournalStore } from "@/store/useJournalStore"
import { usePersonalRecipes, useRecipesStore } from "@/store/useRecipesStore"
import { useShoppingStore } from "@/store/useShoppingStore"
import { useTheme } from "@/theme/ThemeContext"

function ProfileScreen(props: RootStackScreenProps<"Profile">) {
    const { navigation } = props
    const user = useCurrentUser()
    const logout = useAuthStore((state) => state.logout)
    const deleteAccount = useAuthStore((state) => state.deleteAccount)
    const { theme, toggleTheme, resetTheme } = useTheme()
    const favoritesCount = useFavoriteIds().length
    const personalCount = usePersonalRecipes().length
    const entriesCount = useJournalEntries().length
    const averageRating = useAverageRating()
    const simulateErrors = useRecipesStore((state) => state.simulateErrors)
    const setSimulateErrors = useRecipesStore((state) => state.setSimulateErrors)
    const deleteRecipes = useRecipesStore((state) => state.deleteUserData)
    const deleteFavorites = useFavoritesStore((state) => state.deleteUserData)
    const deleteShopping = useShoppingStore((state) => state.deleteUserData)
    const deleteJournal = useJournalStore((state) => state.deleteUserData)

    const onConfirmDelete = () => {
        if (user === null) return
        deleteRecipes(user.id)
        deleteFavorites(user.id)
        deleteShopping(user.id)
        deleteJournal(user.id)
        resetTheme()
        // En dernier : cette action ferme la session
        deleteAccount()
    }

    const onDeleteAccount = () => {
        Alert.alert(
            "Supprimer mon compte",
            "Votre compte et toutes vos données seront supprimés définitivement.",
            [
                { text: "Annuler", style: "cancel" },
                { text: "Supprimer", style: "destructive", onPress: onConfirmDelete },
            ],
        )
    }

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

        <AtomButton type="secondary" text="Se déconnecter" onPress={logout} />
        <AtomButton type="danger" text="Supprimer mon compte" onPress={onDeleteAccount} />
    </AppLayout>
}

export default ProfileScreen
