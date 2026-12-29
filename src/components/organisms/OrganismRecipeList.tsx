import { FlatList, StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import MoleculeRecipeCard from "@/components/molecules/MoleculeRecipeCard"
import MoleculeStateMessage from "@/components/molecules/MoleculeStateMessage"
import { spacing } from "@/theme"
import type { OrganismRecipeListProps } from "@/types/organismrecipelist.types"
import { getRecipeImage } from "@/utils/recipeImages"

function OrganismRecipeList(props: OrganismRecipeListProps) {
    const { recipes, onSelect, emptyMessage, header, onEdit, onDelete } = props

    return <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <View style={styles.item}>
            <MoleculeRecipeCard
                recipe={item}
                imageSource={getRecipeImage(item.image)}
                onPress={onSelect}
            />
            {onEdit !== undefined && <AtomButton
                type="secondary"
                text="Modifier"
                onPress={() => onEdit(item)}
            />}
            {onDelete !== undefined && <AtomButton
                type="danger"
                text="Supprimer"
                onPress={() => onDelete(item)}
            />}
        </View>}
        ListHeaderComponent={header}
        ListEmptyComponent={<MoleculeStateMessage type="empty" message={emptyMessage} />}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
    />
}

const styles = StyleSheet.create({
    item: {
        gap: spacing.sm,
    },
    content: {
        flexGrow: 1,
        gap: spacing.md,
        padding: spacing.md,
    },
})

export default OrganismRecipeList
