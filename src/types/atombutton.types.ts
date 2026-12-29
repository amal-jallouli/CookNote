type AtomButtonType = "primary" | "secondary" | "danger"

type AtomButtonProps = {
    text: string
    onPress: () => void
    type?: AtomButtonType
    loading?: boolean
    disabled?: boolean
}

export type {
    AtomButtonProps,
    AtomButtonType,
}
