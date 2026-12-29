import type { ReactNode } from "react"
import type { Edge } from "react-native-safe-area-context"

type AppLayoutProps = {
    children: ReactNode
    title: string
    // "fixed" pour les ecrans qui contiennent une FlatList ou une SectionList
    behavior?: "scroll" | "fixed"
    onBack?: () => void
    onProfile?: () => void
    safeEdges?: readonly Edge[]
}

export type {
    AppLayoutProps,
}
