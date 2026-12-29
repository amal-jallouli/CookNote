import type { StyleProp, TextStyle } from "react-native"
import type { ColorName, TextVariant } from "@/theme"

type AtomTextProps = {
    text?: string
    variant?: TextVariant
    color?: ColorName
    position?: "left" | "center" | "right"
    numberOfLines?: number
    style?: StyleProp<TextStyle>
}

export type {
    AtomTextProps,
}
