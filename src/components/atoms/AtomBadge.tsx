import { StyleSheet, Text, View } from "react-native"
import { spacing, typography } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { AtomBadgeProps } from "@/types/atombadge.types"

function AtomBadge(props: AtomBadgeProps) {
    const { text, color = "primary" } = props
    const { colors } = useTheme()

    return <View style={[styles.badge, { borderColor: colors[color] }]}>
        <Text style={[typography.caption, { color: colors[color] }]}>{text}</Text>
    </View>
}

const styles = StyleSheet.create({
    badge: {
        alignSelf: "flex-start",
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
    },
})

export default AtomBadge
