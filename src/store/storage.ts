import { createMMKV } from "react-native-mmkv"
import type { StateStorage } from "zustand/middleware"

const storage = createMMKV({ id: "cooknote-storage" })

// Adaptateur MMKV pour le middleware persist de Zustand
const zustandStorage: StateStorage = {
    // MMKV renvoie undefined si la cle n'existe pas, persist attend null
    getItem: (name) => storage.getString(name) ?? null,
    setItem: (name, value) => {
        storage.set(name, value)
    },
    removeItem: (name) => {
        storage.remove(name)
    },
}

export {
    storage,
    zustandStorage,
}
