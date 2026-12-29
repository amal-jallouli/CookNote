import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import { spacing } from "@/theme"
import type { MoleculeStepInputProps } from "@/types/moleculestepinput.types"

function MoleculeStepInput(props: MoleculeStepInputProps) {
    const { label, value, onChangeText, onRemove } = props

    return <View style={styles.row}>
        <View style={styles.field}>
            <AtomInput
                accessibilityLabel={label}
                placeholder={label}
                multiline
                value={value}
                onChangeText={onChangeText}
            />
        </View>
        <AtomIconButton
            icon="trash-outline"
            accessibilityLabel={`Supprimer : ${label}`}
            color="danger"
            onPress={onRemove}
        />
    </View>
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
    },
    field: {
        flex: 1,
    },
})

export default MoleculeStepInput
