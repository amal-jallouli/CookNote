import { randomUUID } from "react-native-quick-crypto"

function createId(): string {
    return randomUUID()
}

export {
    createId,
}
