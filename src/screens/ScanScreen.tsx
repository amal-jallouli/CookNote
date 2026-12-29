import { useRef, useState } from "react"
import { Linking, StyleSheet, View } from "react-native"
import { useIsFocused } from "@react-navigation/native"
import { Camera } from "react-native-vision-camera"
import {
    useBarcodeScannerOutput,
    type Barcode,
    type TargetBarcodeFormat,
} from "react-native-vision-camera-barcode-scanner"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeCameraPermission from "@/components/molecules/MoleculeCameraPermission"
import AppLayout from "@/components/templates/AppLayout"
import { useCameraAccess } from "@/hooks/useCameraAccess"
import type { RootStackScreenProps } from "@/navigation/types"
import { useRecipesStore } from "@/store/useRecipesStore"
import { spacing } from "@/theme"
import { parseRecipeQr } from "@/utils/parseRecipeQr"

// Hors du composant : la reference reste la meme a chaque rendu
const barcodeFormats: TargetBarcodeFormat[] = ["qr-code"]

function ScanScreen(props: RootStackScreenProps<"Scan">) {
    const { navigation } = props
    const { hasPermission, isRefused } = useCameraAccess()
    const isFocused = useIsFocused()
    const loadRecipe = useRecipesStore((state) => state.loadRecipe)
    const [error, setError] = useState("")
    // La camera lit le meme QR plusieurs fois par seconde : on traite une seule lecture
    const isHandling = useRef(false)

    const onScan = async (barcodes: Barcode[]) => {
        const value = barcodes[0]?.rawValue
        if (value === undefined || isHandling.current) return
        isHandling.current = true

        const recipeId = parseRecipeQr(value)
        if (recipeId === null) {
            setError("Ce QR code n'est pas une recette CookNote")
            return
        }
        const { recipe, error: loadError } = await loadRecipe(recipeId)
        if (recipe === null) {
            // Identifiant inconnu : message de RecipeNotFoundError
            setError(loadError)
            return
        }
        navigation.popTo("Main", {
            screen: "JournalTab",
            params: { screen: "NewJournalEntry", params: { recipeId }, merge: true },
        })
    }

    const scannerOutput = useBarcodeScannerOutput({
        barcodeFormats,
        onBarcodeScanned: onScan,
        onError: () => setError("Le QR code n'a pas pu être lu"),
    })

    const onRetry = () => {
        isHandling.current = false
        setError("")
    }

    return <AppLayout title="Scanner un QR code" behavior="fixed" onBack={() => navigation.goBack()}>
        <View style={styles.content}>
            {isRefused && <MoleculeCameraPermission onOpenSettings={() => Linking.openSettings()} />}
            {hasPermission && <>
                <Camera
                    style={styles.camera}
                    device="back"
                    isActive={isFocused && error === ""}
                    outputs={[scannerOutput]}
                    onError={() => setError("La caméra n'est pas disponible")}
                />
                {error === ""
                    ? <AtomText text="Placez le QR code d'une recette devant la caméra" position="center" />
                    : <>
                        <AtomText text={error} color="danger" position="center" />
                        <AtomButton text="Scanner à nouveau" onPress={onRetry} />
                    </>
                }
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

export default ScanScreen
