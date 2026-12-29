import { SectionList, StyleSheet } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import MoleculeShoppingItem from "@/components/molecules/MoleculeShoppingItem"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import { spacing } from "@/theme"
import type { OrganismShoppingListProps } from "@/types/organismshoppinglist.types"

function OrganismShoppingList(props: OrganismShoppingListProps) {
    const { sections, onToggle } = props

    return <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MoleculeShoppingItem item={item} onToggle={onToggle} />}
        renderSectionHeader={({ section }) => <AtomText
            text={section.title}
            variant="subtitle"
            style={styles.header}
        />}
        ListEmptyComponent={<MoleculeStateMessage
            type="empty"
            message="Votre liste de courses est vide"
        />}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.content}
    />
}

const styles = StyleSheet.create({
    header: {
        paddingTop: spacing.md,
    },
    content: {
        flexGrow: 1,
        padding: spacing.md,
    },
})

export default OrganismShoppingList
