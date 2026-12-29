import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculeStepperProps } from "@/types/moleculestepper.types"

function MoleculeStepper(props: MoleculeStepperProps) {
    const { label, value, min, max, onChange } = props

    return <View style={styles.row}>
        <AtomText text={label} style={styles.label} />
        <AtomIconButton
            icon="remove-circle-outline"
            accessibilityLabel={`Diminuer : ${label}`}
            disabled={value <= min}
            onPress={() => onChange(value - 1)}
        />
        <AtomText text={String(value)} variant="subtitle" />
        <AtomIconButton
            icon="add-circle-outline"
            accessibilityLabel={`Augmenter : ${label}`}
            disabled={value >= max}
            onPress={() => onChange(value + 1)}
        />
    </View>
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
    },
    label: {
        flex: 1,
    },
})

export default MoleculeStepper
