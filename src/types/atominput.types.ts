import type { TextInputProps } from "react-native"

// On reutilise les props natives utiles de TextInput
type AtomInputProps = Pick<
    TextInputProps,
    | "value"
    | "onChangeText"
    | "placeholder"
    | "secureTextEntry"
    | "keyboardType"
    | "autoCapitalize"
    | "multiline"
    | "accessibilityLabel"
> & {
    hasError?: boolean
    hasIcon?: boolean
}

export type {
    AtomInputProps,
}
