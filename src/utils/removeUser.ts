import type { UserId } from "@/types/user.types"

// Renvoie les memes donnees sans l'entree de cet utilisateur
function removeUser<T>(data: Record<UserId, T>, userId: UserId): Record<UserId, T> {
    return Object.fromEntries(Object.entries(data).filter(([id]) => id !== userId))
}

export {
    removeUser,
}
