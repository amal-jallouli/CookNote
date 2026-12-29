import { StyleSheet, View } from "react-native"
import QRCode from "react-native-qrcode-svg"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculeRecipeQrProps } from "@/types/moleculerecipeqr.types"
import { buildRecipeQr } from "@/utils/buildRecipeQr"

function MoleculeRecipeQr(props: MoleculeRecipeQrProps) {
    const { recipeId } = props

    return <View style={styles.container}>
        {/* Noir sur blanc avec une marge, meme en theme sombre, pour rester lisible par la camera */}
        <QRCode
            value={buildRecipeQr(recipeId)}
            size={200}
            quietZone={spacing.md}
            color="black"
            backgroundColor="white"
        />
        <AtomText text="À scanner depuis Carnet → Nouvelle entrée" variant="caption" />
    </View>
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        gap: spacing.sm,
    },
})

export default MoleculeRecipeQr
