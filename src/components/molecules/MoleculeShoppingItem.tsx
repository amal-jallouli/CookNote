import { Pressable, StyleSheet } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculeShoppingItemProps } from "@/types/moleculeshoppingitem.types"

function MoleculeShoppingItem(props: MoleculeShoppingItemProps) {
    const { item, onToggle } = props

    return <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.checked }}
        accessibilityLabel={item.name}
        onPress={() => onToggle(item.id)}
        style={styles.row}
    >
        <AtomText text={item.checked ? "☑" : "☐"} color="primary" style={styles.box} />
        <AtomText
            text={item.name}
            color={item.checked ? "muted" : "text"}
            style={[styles.name, item.checked && styles.checked]}
        />
        <AtomText text={`${item.quantity} ${item.unit}`} color="muted" />
    </Pressable>
}

const styles = StyleSheet.create({
    row: {
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
    },
    box: {
        fontSize: 24,
    },
    name: {
        flex: 1,
    },
    checked: {
        textDecorationLine: "line-through",
    },
})

export default MoleculeShoppingItem
