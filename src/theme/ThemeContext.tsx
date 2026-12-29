import { createContext, useContext, useMemo, useState } from "react"
import { storage } from "@/store/storage"
import { useCurrentUserId } from "@/store/useAuthStore"
import { themes, type ThemeName } from "@/theme"
import type { ThemeContextValue, ThemeProviderProps } from "@/types/themecontext.types"
import type { UserId } from "@/types/user.types"
import { isRecord } from "@/utils/guards"
import { removeUser } from "@/utils/removeUser"

const THEME_KEY = "themes"

type UserThemes = Record<UserId, ThemeName>

function isUserThemes(value: unknown): value is UserThemes {
    return isRecord(value)
        && Object.values(value).every((theme) => theme === "light" || theme === "dark")
}

function readUserThemes(): UserThemes {
    const saved = storage.getString(THEME_KEY)
    if (saved === undefined) return {}
    const value: unknown = JSON.parse(saved)
    return isUserThemes(value) ? value : {}
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function ThemeProvider(props: ThemeProviderProps) {
    const { children } = props
    const userId = useCurrentUserId()
    // MMKV est synchrone : le bon theme est connu des le premier rendu
    const [userThemes, setUserThemes] = useState<UserThemes>(readUserThemes)
    // Theme clair par defaut, et dans la partie publique
    const theme = userId === null ? "light" : userThemes[userId] ?? "light"

    const value = useMemo<ThemeContextValue>(() => ({
        theme,
        colors: themes[theme],
        toggleTheme: () => {
            if (userId === null) return
            const nextThemes: UserThemes = {
                ...userThemes,
                [userId]: theme === "light" ? "dark" : "light",
            }
            setUserThemes(nextThemes)
            storage.set(THEME_KEY, JSON.stringify(nextThemes))
        },
        resetTheme: () => {
            if (userId === null) return
            const nextThemes = removeUser(userThemes, userId)
            setUserThemes(nextThemes)
            storage.set(THEME_KEY, JSON.stringify(nextThemes))
        },
    }), [theme, userId, userThemes])

    return <ThemeContext.Provider value={value}>
        {children}
    </ThemeContext.Provider>
}

function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext)
    if (context === null) {
        throw new Error("useTheme doit être utilisé dans ThemeProvider")
    }
    return context
}

export {
    ThemeProvider,
    useTheme,
}
