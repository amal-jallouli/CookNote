type ThemeName = "light" | "dark"

const lightColors = {
    primary: "#1F7A1F",
    text: "#1C1917",
    muted: "#57534E",
    background: "#FAFAF9",
    card: "#FFFFFF",
    border: "#D6D3D1",
    danger: "#B91C1C",
    success: "#15803D",
    star: "#B45309",
    onPrimary: "#FFFFFF",
}

type Colors = typeof lightColors
type ColorName = keyof Colors

// Le type Colors oblige le theme sombre a definir les memes couleurs
const darkColors: Colors = {
    primary: "#74C476",
    text: "#FAFAF9",
    muted: "#A8A29E",
    background: "#1C1917",
    card: "#292524",
    border: "#57534E",
    danger: "#F87171",
    success: "#4ADE80",
    star: "#FBBF24",
    onPrimary: "#1C1917",
}

const themes: Record<ThemeName, Colors> = {
    light: lightColors,
    dark: darkColors,
}

const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
} as const

const typography = {
    title: { fontSize: 24, fontWeight: "700" },
    subtitle: { fontSize: 18, fontWeight: "600" },
    body: { fontSize: 16, fontWeight: "400" },
    label: { fontSize: 14, fontWeight: "500" },
    caption: { fontSize: 12, fontWeight: "400" },
} as const

type TextVariant = keyof typeof typography

export {
    spacing,
    themes,
    typography,
}

export type {
    ColorName,
    Colors,
    TextVariant,
    ThemeName,
}
