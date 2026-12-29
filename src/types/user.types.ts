type User = {
    readonly id: string
    name: string
    email: string
}

type UserId = User["id"]

// Compte stocke sur le telephone : jamais de mot de passe en clair
type Account = User & {
    passwordHash: string
    salt: string
}

export type {
    Account,
    User,
    UserId,
}
