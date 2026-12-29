import type { Status } from "@/types/status.types"
import type { Account, UserId } from "@/types/user.types"

type RegisterInput = {
    name: string
    email: string
    password: string
}

type LoginInput = Omit<RegisterInput, "name">

type AuthState = {
    accounts: Account[]
    currentUserId: UserId | null
    status: Status
    error: string
}

type AuthActions = {
    register: (input: RegisterInput) => Promise<void>
    login: (input: LoginInput) => Promise<void>
    logout: () => void
    deleteAccount: () => void
    clearError: () => void
}

export type {
    AuthActions,
    AuthState,
    LoginInput,
    RegisterInput,
}
