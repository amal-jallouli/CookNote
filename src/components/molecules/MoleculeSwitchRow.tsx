import { StyleSheet, Switch, View } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeSwitchRowProps } from "@/types/moleculeswitchrow.types"

function MoleculeSwitchRow(props: MoleculeSwitchRowProps) {
    const { label, value, onValueChange } = props
    const { colors } = useTheme()

    return <View style={styles.row}>
        <AtomText text={label} style={styles.label} />
        <Switch
            accessibilityLabel={label}
            value={value}
            onValueChange={onValueChange}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.card}
        />
    </View>
}

const styles = StyleSheet.create({
    row: {
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
    },
    label: {
        flex: 1,
    },
})

export default MoleculeSwitchRow
