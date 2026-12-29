import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native"
import { spacing, typography, type ColorName } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { AtomButtonProps, AtomButtonType } from "@/types/atombutton.types"

// Couleur principale de chaque type de bouton
const buttonColors: Record<AtomButtonType, ColorName> = {
    primary: "primary",
    secondary: "primary",
    danger: "danger",
}

function AtomButton(props: AtomButtonProps) {
    const {
        text,
        onPress,
        type = "primary",
        loading = false,
        disabled = false,
    } = props
    const { colors } = useTheme()
    const isDisabled = disabled || loading
    const isOutlined = type === "secondary"
    const mainColor = colors[buttonColors[type]]
    const textColor = isOutlined ? mainColor : colors.onPrimary

    return <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        onPress={onPress}
        disabled={isDisabled}
        style={({ pressed }) => [
            styles.button,
            {
                backgroundColor: isOutlined ? "transparent" : mainColor,
                borderColor: mainColor,
                opacity: pressed || isDisabled ? 0.6 : 1,
            },
        ]}
    >
        {loading
            ? <ActivityIndicator color={textColor} />
            : <Text style={[typography.body, styles.text, { color: textColor }]}>{text}</Text>
        }
    </Pressable>
}

const styles = StyleSheet.create({
    button: {
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: 8,
        borderWidth: 1,
    },
    text: {
        fontWeight: "600",
        textAlign: "center",
    },
})

export default AtomButton
