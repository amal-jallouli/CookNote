import { StyleSheet, View } from "react-native"
import AtomInput from "@/components/atoms/AtomInput"
import AtomText from "@/components/atoms/AtomText"
import type { MoleculeInputProps } from "@/types/moleculeinput.types"

function MoleculeInput(props: MoleculeInputProps) {
    const { label, error, ...rest } = props

    return <View style={styles.container}>
        <AtomText text={label} variant="label" />
        <AtomInput {...rest} accessibilityLabel={label} hasError={Boolean(error)} />
        <AtomText text={error} variant="caption" color="danger" />
    </View>
}

const styles = StyleSheet.create({
    container: {
        gap: 6,
    },
})

export default MoleculeInput
