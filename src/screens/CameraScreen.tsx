import { useState } from "react"
import { Linking, StyleSheet, View } from "react-native"
import { useIsFocused } from "@react-navigation/native"
import { Camera, usePhotoOutput } from "react-native-vision-camera"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeCameraPermission from "@/components/molecules/MoleculeCameraPermission"
import AppLayout from "@/components/templates/AppLayout"
import { useCameraAccess } from "@/hooks/useCameraAccess"
import type { RootStackScreenProps } from "@/navigation/types"
import { spacing } from "@/theme"

function CameraScreen(props: RootStackScreenProps<"Camera">) {
    const { navigation, route } = props
    const { hasPermission, isRefused } = useCameraAccess()
    // La camera est coupee quand l'ecran n'est plus visible
    const isFocused = useIsFocused()
    const photoOutput = usePhotoOutput()
    const [isCapturing, setIsCapturing] = useState(false)
    const [error, setError] = useState("")

    const onCapture = async () => {
        setIsCapturing(true)
        setError("")
        try {
            const { filePath } = await photoOutput.capturePhotoToFile({}, {})
            // merge : le formulaire garde ses autres parametres (id, recipeId)
            if (route.params.target === "RecipeForm") {
                navigation.popTo("Main", {
                    screen: "MyRecipesTab",
                    params: { screen: "RecipeForm", params: { photoPath: filePath }, merge: true },
                })
            } else {
                navigation.popTo("Main", {
                    screen: "JournalTab",
                    params: { screen: "NewJournalEntry", params: { photoPath: filePath }, merge: true },
                })
            }
        } catch {
            setError("La photo n'a pas pu être prise, réessayez")
            setIsCapturing(false)
        }
    }

    return <AppLayout title="Prendre une photo" behavior="fixed" onBack={() => navigation.goBack()}>
        <View style={styles.content}>
            {isRefused && <MoleculeCameraPermission onOpenSettings={() => Linking.openSettings()} />}
            {hasPermission && <>
                <Camera
                    style={styles.camera}
                    device="back"
                    isActive={isFocused}
                    outputs={[photoOutput]}
                    onError={() => setError("La caméra n'est pas disponible")}
                />
                <AtomText text={error} color="danger" position="center" />
                <AtomButton text="Prendre la photo" onPress={onCapture} loading={isCapturing} />
            </>}
        </View>
    </AppLayout>
}

const styles = StyleSheet.create({
    content: {
        flex: 1,
        gap: spacing.md,
        padding: spacing.md,
    },
    camera: {
        flex: 1,
    },
})

export default CameraScreen
