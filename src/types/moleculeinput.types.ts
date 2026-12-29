import type { AtomInputProps } from "@/types/atominput.types"

type MoleculeInputProps = Omit<AtomInputProps, "hasError" | "hasIcon" | "accessibilityLabel"> & {
    label: string
    error?: string
}

export type {
    MoleculeInputProps,
}
