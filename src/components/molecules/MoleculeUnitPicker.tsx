import { useState } from "react"
import { Modal, Pressable, StyleSheet, View } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeUnitPickerProps } from "@/types/moleculeunitpicker.types"
import { units } from "@/utils/units"

function MoleculeUnitPicker(props: MoleculeUnitPickerProps) {
    const { unit, onSelect } = props
    const { colors } = useTheme()
    const [isOpen, setIsOpen] = useState(false)

    const onClose = () => setIsOpen(false)

    const onChoose = (value: string) => {
        onSelect(value)
        onClose()
    }

    return <>
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Unité : ${unit}`}
            onPress={() => setIsOpen(true)}
            style={[styles.field, { borderColor: colors.border, backgroundColor: colors.card }]}
        >
            <AtomText text={unit || "Unité"} numberOfLines={1} style={styles.value} />
            <Ionicons name="chevron-down" size={20} color={colors.muted} />
        </Pressable>
        <Modal visible={isOpen} transparent animationType="slide" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={[styles.sheet, { backgroundColor: colors.card }]}>
                    <AtomText text="Choisir une unité" variant="subtitle" position="center" />
                    {units.map((item) => <Pressable
                        key={item}
                        accessibilityRole="button"
                        onPress={() => onChoose(item)}
                        style={[styles.row, { borderBottomColor: colors.border }]}
                    >
                        <AtomText text={item} color={item === unit ? "primary" : "text"} />
                    </Pressable>)}
                    <AtomButton type="secondary" text="Fermer" onPress={onClose} />
                </View>
            </View>
        </Modal>
    </>
}

const styles = StyleSheet.create({
    field: {
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xs,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 8,
    },
    value: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    sheet: {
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

export default MoleculeUnitPicker
