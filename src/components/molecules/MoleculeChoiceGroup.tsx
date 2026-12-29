import { Pressable, StyleSheet, View } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeChoiceGroupProps } from "@/types/moleculechoicegroup.types"

// Composant generique : T est l'union des valeurs possibles
function MoleculeChoiceGroup<T extends string>(props: MoleculeChoiceGroupProps<T>) {
    const { label, choices, selected, onSelect } = props
    const { colors } = useTheme()

    return <View style={styles.container}>
        <AtomText text={label} variant="label" />
        <View style={styles.choices}>
            {choices.map((choice) => {
                const isSelected = choice.value === selected
                return <Pressable
                    key={choice.value}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => onSelect(choice.value)}
                    style={[
                        styles.choice,
                        {
                            borderColor: isSelected ? colors.primary : colors.border,
                            backgroundColor: isSelected ? colors.primary : colors.card,
                        },
                    ]}
                >
                    <AtomText
                        text={choice.label}
                        variant="label"
                        color={isSelected ? "onPrimary" : "text"}
                    />
                </Pressable>
            })}
        </View>
    </View>
}

const styles = StyleSheet.create({
    container: {
        gap: 6,
    },
    choices: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm,
    },
    choice: {
        minHeight: 40,
        justifyContent: "center",
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 8,
    },
})

export default MoleculeChoiceGroup
