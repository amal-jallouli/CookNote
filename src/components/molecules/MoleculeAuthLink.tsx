import { Pressable, StyleSheet, View } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculeAuthLinkProps } from "@/types/moleculeauthlink.types"

function MoleculeAuthLink(props: MoleculeAuthLinkProps) {
    const { question, linkText, onPress } = props

    return <View style={styles.row}>
        <AtomText text={question} color="muted" />
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={linkText}
            onPress={onPress}
            hitSlop={12}
        >
            <AtomText text={linkText} color="primary" style={styles.link} />
        </Pressable>
    </View>
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: spacing.xs,
    },
    link: {
        fontWeight: "700",
    },
})

export default MoleculeAuthLink
