import { StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculeCameraPermissionProps } from "@/types/moleculecamerapermission.types"

function MoleculeCameraPermission(props: MoleculeCameraPermissionProps) {
    const { onOpenSettings } = props

    return <View style={styles.container}>
        <AtomText
            text="L'accès à la caméra est refusé. Autorisez-le dans les réglages pour continuer."
            position="center"
        />
        <AtomButton text="Ouvrir les réglages" onPress={onOpenSettings} />
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        gap: spacing.md,
    },
})

export default MoleculeCameraPermission
