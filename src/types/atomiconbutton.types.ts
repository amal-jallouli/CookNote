import type { ComponentProps } from "react"
import type Ionicons from "react-native-vector-icons/Ionicons"
import type { ColorName } from "@/theme"

type IconName = ComponentProps<typeof Ionicons>["name"]

type AtomIconButtonProps = {
    icon: IconName
    // Obligatoire : un bouton sans texte doit etre decrit aux lecteurs d'ecran
    accessibilityLabel: string
    onPress: () => void
    color?: ColorName
    size?: number
    disabled?: boolean
}

export type {
    AtomIconButtonProps,
    IconName,
}
