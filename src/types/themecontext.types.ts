import type { ReactNode } from "react"
import type { Colors, ThemeName } from "@/theme"

type ThemeContextValue = {
    theme: ThemeName
    colors: Colors
    toggleTheme: () => void
}

type ThemeProviderProps = {
    children: ReactNode
}

export type {
    ThemeContextValue,
    ThemeProviderProps,
}
