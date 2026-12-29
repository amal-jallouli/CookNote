import { useEffect, useState } from "react"

// Renvoie la valeur seulement quand elle n'a pas change pendant delay ms
function useDebounce<T>(value: T, delay = 400): T {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay)
        // Nettoyage : chaque nouvelle frappe annule le timer precedent
        return () => clearTimeout(timer)
    }, [value, delay])

    return debouncedValue
}

export {
    useDebounce,
}
