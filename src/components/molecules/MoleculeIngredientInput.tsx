import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculeIngredientInputProps } from "@/types/moleculeingredientinput.types"

function MoleculeIngredientInput(props: MoleculeIngredientInputProps) {
    const { ingredient, onChange, onRemove } = props

    return <View style={styles.container}>
        <AtomInput
            accessibilityLabel="Nom de l'ingrédient"
            placeholder="Ingrédient"
            value={ingredient.name}
            onChangeText={(name) => onChange({ name })}
            hasError={ingredient.error !== ""}
        />
        <View style={styles.row}>
            <View style={styles.field}>
                <AtomInput
                    accessibilityLabel="Quantité"
                    placeholder="Quantité"
                    keyboardType="decimal-pad"
                    value={ingredient.quantity}
                    onChangeText={(quantity) => onChange({ quantity })}
                    hasError={ingredient.error !== ""}
                />
            </View>
            <View style={styles.field}>
                <AtomInput
                    accessibilityLabel="Unité"
                    placeholder="Unité (g, ml…)"
                    autoCapitalize="none"
                    value={ingredient.unit}
                    onChangeText={(unit) => onChange({ unit })}
                />
            </View>
            <AtomIconButton
                icon="trash-outline"
                accessibilityLabel="Supprimer l'ingrédient"
                color="danger"
                onPress={onRemove}
            />
        </View>
        <AtomText text={ingredient.error} variant="caption" color="danger" />
    </View>
}

const styles = StyleSheet.create({
    container: {
        gap: spacing.sm,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
    },
    field: {
        flex: 1,
    },
})

export default MoleculeIngredientInput
