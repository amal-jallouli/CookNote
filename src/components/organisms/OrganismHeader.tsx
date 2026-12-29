import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { OrganismHeaderProps } from "@/types/organismheader.types"

function OrganismHeader(props: OrganismHeaderProps) {
    const { title, onBack, onProfile } = props
    const { colors } = useTheme()

    return <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.side}>
            {onBack !== undefined && <AtomIconButton
                icon="arrow-back"
                accessibilityLabel="Retour"
                onPress={onBack}
            />}
        </View>
        <AtomText
            text={title}
            variant="subtitle"
            position="center"
            numberOfLines={1}
            style={styles.title}
        />
        <View style={styles.side}>
            {onProfile !== undefined && <AtomIconButton
                icon="person-circle-outline"
                accessibilityLabel="Ouvrir le profil"
                onPress={onProfile}
                size={28}
            />}
        </View>
    </View>
}

const styles = StyleSheet.create({
    header: {
        height: 56,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: spacing.sm,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    // Cotes de meme largeur : le titre reste centre
    side: {
        width: 48,
        alignItems: "center",
    },
    title: {
        flex: 1,
    },
})

export default OrganismHeader
