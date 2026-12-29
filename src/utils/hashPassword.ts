import { createHash, randomBytes } from "react-native-quick-crypto"

// Sel aleatoire : deux comptes avec le meme mot de passe ont un hash different
function createSalt(): string {
    return randomBytes(16).toString("hex")
}

async function hashPassword(password: string, salt: string): Promise<string> {
    return createHash("sha256").update(`${salt}${password}`).digest("hex")
}

export {
    createSalt,
    hashPassword,
}
