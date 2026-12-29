import { FlatList, Modal, Pressable, StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { OrganismRecipePickerProps } from "@/types/organismrecipepicker.types"

function OrganismRecipePicker(props: OrganismRecipePickerProps) {
    const { visible, recipes, onSelect, onClose } = props
    const { colors } = useTheme()

    return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
        <View style={styles.overlay}>
            <View style={[styles.sheet, { backgroundColor: colors.card }]}>
                <AtomText text="Choisir une recette" variant="subtitle" position="center" />
                <FlatList
                    data={recipes}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <Pressable
                        accessibilityRole="button"
                        onPress={() => onSelect(item.id)}
                        style={[styles.row, { borderBottomColor: colors.border }]}
                    >
                        <AtomText text={item.title} />
                    </Pressable>}
                    ListEmptyComponent={<AtomText text="Aucune recette" color="muted" position="center" />}
                />
                <AtomButton type="secondary" text="Fermer" onPress={onClose} />
            </View>
        </View>
    </Modal>
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    sheet: {
        maxHeight: "80%",
        gap: spacing.md,
        padding: spacing.md,
        paddingBottom: 48,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    row: {
        minHeight: 48,
        justifyContent: "center",
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
})

export default OrganismRecipePicker
