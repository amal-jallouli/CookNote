import { Pressable, StyleSheet } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import { useTheme } from "@/theme/ThemeContext"
import type { AtomIconButtonProps } from "@/types/atomiconbutton.types"

function AtomIconButton(props: AtomIconButtonProps) {
    const {
        icon,
        accessibilityLabel,
        onPress,
        color = "text",
        size = 24,
        disabled = false,
    } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        disabled={disabled}
        hitSlop={4}
        style={({ pressed }) => [styles.button, { opacity: pressed || disabled ? 0.5 : 1 }]}
    >
        <Ionicons name={icon} size={size} color={colors[color]} />
    </Pressable>
}

const styles = StyleSheet.create({
    button: {
        minWidth: 40,
        minHeight: 40,
        alignItems: "center",
        justifyContent: "center",
    },
})

export default AtomIconButton
