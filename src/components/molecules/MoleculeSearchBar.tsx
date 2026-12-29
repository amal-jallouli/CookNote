import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import type { MoleculeSearchBarProps } from "@/types/moleculesearchbar.types"

function MoleculeSearchBar(props: MoleculeSearchBarProps) {
    const { value, onChangeText, placeholder = "Rechercher" } = props

    return <View style={styles.container}>
        <View style={styles.input}>
            <AtomInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                accessibilityLabel={placeholder}
                autoCapitalize="none"
            />
        </View>
        {value !== "" && <AtomIconButton
            icon="close"
            accessibilityLabel="Effacer la recherche"
            onPress={() => onChangeText("")}
        />}
    </View>
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
    },
    input: {
        flex: 1,
    },
})

export default MoleculeSearchBar
