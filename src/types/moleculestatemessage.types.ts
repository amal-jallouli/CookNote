type MoleculeStateMessageProps =
    | { type: "loading" }
    | { type: "empty", message: string }
    | { type: "error", message: string, onRetry: () => void }

export type {
    MoleculeStateMessageProps,
}
