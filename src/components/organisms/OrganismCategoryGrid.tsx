import { FlatList, StyleSheet } from "react-native"
import MoleculeCategoryCard from "@/components/molecules/MoleculeCategoryCard"
import { spacing } from "@/theme"
import type { OrganismCategoryGridProps } from "@/types/organismcategorygrid.types"

function OrganismCategoryGrid(props: OrganismCategoryGridProps) {
    const { categories, onSelect, header } = props

    return <FlatList
        data={categories}
        numColumns={2}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <MoleculeCategoryCard category={item} onPress={onSelect} />}
        ListHeaderComponent={header}
        keyboardShouldPersistTaps="handled"
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
    />
}

const styles = StyleSheet.create({
    row: {
        gap: spacing.md,
    },
    content: {
        gap: spacing.md,
        padding: spacing.md,
    },
})

export default OrganismCategoryGrid
