import { Image, StyleSheet } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import MoleculeRatingStars from "@/components/molecules/MoleculeRatingStars"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import AppLayout from "@/components/templates/AppLayout"
import type { JournalStackScreenProps } from "@/navigation/types"
import { useJournalEntries } from "@/store/useJournalStore"
import { formatDate } from "@/utils/date"

function JournalEntryDetailScreen(props: JournalStackScreenProps<"JournalEntryDetail">) {
    const { navigation, route } = props
    const entry = useJournalEntries().find((item) => item.id === route.params.id)

    return <AppLayout title="Entrée du carnet" onBack={() => navigation.goBack()} safeEdges={["top"]}>
        {entry === undefined
            ? <MoleculeStateMessage type="empty" message="Cette entrée n'existe plus" />
            : <>
                <Image source={{ uri: entry.photoUri }} style={styles.photo} resizeMode="cover" />
                <AtomText text={entry.recipeTitle} variant="title" />
                <AtomText text={formatDate(entry.date)} color="muted" />
                <MoleculeRatingStars rating={entry.rating} />
                <AtomText text={entry.comment} />
            </>
        }
    </AppLayout>
}

const styles = StyleSheet.create({
    photo: {
        width: "100%",
        height: 280,
        borderRadius: 12,
    },
})

export default JournalEntryDetailScreen
