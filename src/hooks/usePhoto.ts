import { useEffect, useState } from "react"
import { pickImage } from "@/services/media/pickImage"
import { savePhoto } from "@/services/media/savePhoto"

type UsePhotoResult = {
    photoUri: string
    photoError: string
    chooseFromGallery: () => Promise<void>
}

// Photo d'un formulaire : camera (photoPath) ou galerie, toujours copiee dans l'app
function usePhoto(initialUri: string, photoPath: string | undefined): UsePhotoResult {
    const [photoUri, setPhotoUri] = useState(initialUri)
    const [photoError, setPhotoError] = useState("")

    useEffect(() => {
        if (photoPath === undefined) return undefined
        let ignore = false
        savePhoto({ uri: `file://${photoPath}`, name: "photo.jpg" })
            .then((uri) => {
                if (ignore) return
                setPhotoUri(uri)
                setPhotoError("")
            })
            .catch(() => {
                if (!ignore) setPhotoError("La photo n'a pas pu être enregistrée")
            })
        return () => {
            ignore = true
        }
    }, [photoPath])

    const chooseFromGallery = async () => {
        try {
            const image = await pickImage()
            if (image === null) return
            setPhotoUri(await savePhoto(image))
            setPhotoError("")
        } catch {
            setPhotoError("La photo n'a pas pu être enregistrée")
        }
    }

    return { photoUri, photoError, chooseFromGallery }
}

export {
    usePhoto,
}
