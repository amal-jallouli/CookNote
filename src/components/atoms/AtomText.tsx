import { Text } from "react-native"
import { typography } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { AtomTextProps } from "@/types/atomtext.types"

function AtomText(props: AtomTextProps) {
    const {
        text,
        variant = "body",
        color = "text",
        position = "left",
        numberOfLines,
        style,
    } = props
    const { colors } = useTheme()

    if (!text) return null
    return <Text
        numberOfLines={numberOfLines}
        style={[typography[variant], { color: colors[color], textAlign: position }, style]}
    >
        {text}
    </Text>
}

export default AtomText
