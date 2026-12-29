import { keepLocalCopy } from "@react-native-documents/picker"
import type { PickedImage } from "@/services/media/types"

// Copie la photo dans le dossier de documents de l'app : l'URI d'origine est
// temporaire et ne marcherait plus apres un redemarrage.
async function savePhoto(image: PickedImage): Promise<string> {
    const [copy] = await keepLocalCopy({
        files: [{ uri: image.uri, fileName: image.name }],
        destination: "documentDirectory",
    })
    if (copy.status !== "success") throw new Error("La photo n'a pas pu être enregistrée")
    return copy.localUri
}

export {
    savePhoto,
}
