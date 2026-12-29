import { ActivityIndicator, StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeStateMessageProps } from "@/types/moleculestatemessage.types"

// Les 3 etats obligatoires : chargement, vide, erreur avec Reessayer
function MoleculeStateMessage(props: MoleculeStateMessageProps) {
    const { colors } = useTheme()

    if (props.type === "loading") {
        return <View style={styles.container}>
            <ActivityIndicator size="large" color={colors.primary} />
            <AtomText text="Chargement…" color="muted" />
        </View>
    }

    if (props.type === "empty") {
        return <View style={styles.container}>
            <AtomText text={props.message} color="muted" position="center" />
        </View>
    }

    return <View style={styles.container}>
        <AtomText text={props.message} color="danger" position="center" />
        <AtomButton text="Réessayer" onPress={props.onRetry} />
    </View>
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.md,
        paddingVertical: spacing.lg,
    },
})

export default MoleculeStateMessage
