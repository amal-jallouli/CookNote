import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { useShallow } from "zustand/react/shallow"
import { zustandStorage } from "@/store/storage"
import type { AuthActions, AuthState } from "@/types/authstore.types"
import type { Account, User, UserId } from "@/types/user.types"
import { createId } from "@/utils/createId"
import { createSalt, hashPassword } from "@/utils/hashPassword"

function normalizeEmail(email: string): string {
    return email.trim().toLowerCase()
}

const useAuthStore = create<AuthState & AuthActions>()(
    persist(
        (set, get) => ({
            accounts: [],
            currentUserId: null,
            status: "idle",
            error: "",
            register: async ({ name, email, password }) => {
                set({ status: "loading", error: "" })
                try {
                    const normalizedEmail = normalizeEmail(email)
                    if (get().accounts.some((account) => account.email === normalizedEmail)) {
                        set({ status: "error", error: "Cet email est déjà utilisé" })
                        return
                    }
                    const salt = createSalt()
                    const account: Account = {
                        id: createId(),
                        name: name.trim(),
                        email: normalizedEmail,
                        salt,
                        passwordHash: await hashPassword(password, salt),
                    }
                    set((state) => ({
                        accounts: [...state.accounts, account],
                        currentUserId: account.id,
                        status: "success",
                    }))
                } catch {
                    set({ status: "error", error: "L'inscription a échoué, réessayez" })
                }
            },
            login: async ({ email, password }) => {
                set({ status: "loading", error: "" })
                try {
                    const account = get().accounts.find((item) => item.email === normalizeEmail(email))
                    const isValid = account !== undefined
                        && await hashPassword(password, account.salt) === account.passwordHash
                    // Message generique : on ne dit pas si c'est l'email ou le mot de passe
                    if (!isValid) {
                        set({ status: "error", error: "Identifiants incorrects" })
                        return
                    }
                    set({ currentUserId: account.id, status: "success" })
                } catch {
                    set({ status: "error", error: "La connexion a échoué, réessayez" })
                }
            },
            logout: () => set({ currentUserId: null, status: "idle", error: "" }),
            deleteAccount: () => set((state) => ({
                accounts: state.accounts.filter((account) => account.id !== state.currentUserId),
                currentUserId: null,
                status: "idle",
                error: "",
            })),
            clearError: () => set({ status: "idle", error: "" }),
        }),
        {
            name: "auth",
            storage: createJSONStorage(() => zustandStorage),
            // On sauvegarde les donnees, pas les actions ni le status
            partialize: (state) => ({
                accounts: state.accounts,
                currentUserId: state.currentUserId,
            }),
        },
    ),
)

function useCurrentUserId(): UserId | null {
    return useAuthStore((state) => state.currentUserId)
}

// Renvoie le profil public, sans le hash ni le sel
function useCurrentUser(): User | null {
    return useAuthStore(useShallow((state) => {
        const account = state.accounts.find((item) => item.id === state.currentUserId)
        return account === undefined
            ? null
            : { id: account.id, name: account.name, email: account.email }
    }))
}

export {
    useAuthStore,
    useCurrentUser,
    useCurrentUserId,
}
