import { useState } from "react"
import { StyleSheet, TextInput } from "react-native"
import { typography } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { AtomInputProps } from "@/types/atominput.types"

function AtomInput(props: AtomInputProps) {
    const { hasError = false, hasIcon = false, multiline = false, ...rest } = props
    const { colors } = useTheme()
    const [focused, setFocused] = useState(false)
    const borderColor = hasError ? colors.danger : focused ? colors.primary : colors.border

    return <TextInput
        {...rest}
        multiline={multiline}
        placeholderTextColor={colors.muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
            typography.body,
            styles.input,
            multiline && styles.multiline,
            hasIcon && styles.withIcon,
            { borderColor, color: colors.text, backgroundColor: colors.card },
        ]}
    />
}

const styles = StyleSheet.create({
    input: {
        minHeight: 48,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    multiline: {
        minHeight: 88,
        textAlignVertical: "top",
    },
    // Place pour l'icone affichee dans le champ
    withIcon: {
        paddingRight: 52,
    },
})

export default AtomInput
