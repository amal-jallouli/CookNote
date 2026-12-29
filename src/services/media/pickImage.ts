import { launchImageLibrary } from "react-native-image-picker"
import type { PickedImage } from "@/services/media/types"

// Ouvre la galerie. Renvoie null si l'utilisateur annule.
async function pickImage(): Promise<PickedImage | null> {
    const result = await launchImageLibrary({
        mediaType: "photo",
        selectionLimit: 1,
        quality: 0.8,
    })
    if (result.didCancel || result.errorCode) return null

    const asset = result.assets?.[0]
    if (asset?.uri === undefined) return null

    return {
        uri: asset.uri,
        name: asset.fileName ?? "photo.jpg",
    }
}

export {
    pickImage,
}
