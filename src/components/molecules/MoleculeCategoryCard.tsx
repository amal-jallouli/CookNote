import { Pressable, StyleSheet } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeCategoryCardProps } from "@/types/moleculecategorycard.types"
import { categoryIcons, categoryLabels } from "@/utils/labels"

function MoleculeCategoryCard(props: MoleculeCategoryCardProps) {
    const { category, onPress } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        accessibilityLabel={categoryLabels[category]}
        onPress={() => onPress(category)}
        style={({ pressed }) => [
            styles.card,
            {
                backgroundColor: colors.card,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
            },
        ]}
    >
        <AtomText text={categoryIcons[category]} style={styles.icon} />
        <AtomText text={categoryLabels[category]} position="center" />
    </Pressable>
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        // Une carte seule sur la derniere ligne garde la meme largeur
        maxWidth: "50%",
        minHeight: 96,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.xs,
        borderWidth: 1,
        borderRadius: 12,
    },
    icon: {
        fontSize: 32,
        lineHeight: 40,
    },
})

export default MoleculeCategoryCard
