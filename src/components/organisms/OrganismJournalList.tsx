import { FlatList, StyleSheet } from "react-native"
import MoleculeJournalCard from "@/components/molecules/MoleculeJournalCard"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import { spacing } from "@/theme"
import type { OrganismJournalListProps } from "@/types/organismjournallist.types"

function OrganismJournalList(props: OrganismJournalListProps) {
    const { entries, onSelect } = props

    return <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MoleculeJournalCard entry={item} onPress={onSelect} />}
        ListEmptyComponent={<MoleculeStateMessage type="empty" message="Votre carnet est vide" />}
        contentContainerStyle={styles.content}
    />
}

const styles = StyleSheet.create({
    content: {
        flexGrow: 1,
        gap: spacing.md,
        padding: spacing.md,
    },
})

export default OrganismJournalList
