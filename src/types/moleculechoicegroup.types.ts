type Choice<T extends string> = {
    value: T
    label: string
}

type MoleculeChoiceGroupProps<T extends string> = {
    label?: string
    choices: readonly Choice<T>[]
    selected: T
    onSelect: (value: T) => void
}

export type {
    Choice,
    MoleculeChoiceGroupProps,
}
