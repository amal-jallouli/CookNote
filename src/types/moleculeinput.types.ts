import type { AtomInputProps } from "@/types/atominput.types"

type MoleculeInputProps = Omit<AtomInputProps, "hasError" | "accessibilityLabel"> & {
    label: string
    error?: string
}

export type {
    MoleculeInputProps,
}
