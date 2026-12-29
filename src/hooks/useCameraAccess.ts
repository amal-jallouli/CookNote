import { useEffect, useState } from "react"
import { useCameraPermission } from "react-native-vision-camera"

type CameraAccess = {
    hasPermission: boolean
    isRefused: boolean
}

// Demande la permission a l'ouverture de l'ecran et signale un refus
function useCameraAccess(): CameraAccess {
    const { hasPermission, requestPermission } = useCameraPermission()
    const [hasAnswered, setHasAnswered] = useState(false)

    useEffect(() => {
        if (hasPermission) return
        requestPermission()
            .catch(() => false)
            .finally(() => setHasAnswered(true))
    }, [hasPermission, requestPermission])

    return { hasPermission, isRefused: hasAnswered && !hasPermission }
}

export {
    useCameraAccess,
}
