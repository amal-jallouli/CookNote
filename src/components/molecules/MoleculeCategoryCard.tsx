import { Image, Pressable, StyleSheet } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeCategoryCardProps } from "@/types/moleculecategorycard.types"
import { categoryImages } from "@/utils/categoryImages"
import { categoryLabels } from "@/utils/labels"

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
        <Image source={categoryImages[category]} style={styles.image} resizeMode="cover" />
        <AtomText text={categoryLabels[category]} position="center" />
    </Pressable>
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        // Une carte seule sur la derniere ligne garde la meme largeur
        maxWidth: "50%",
        overflow: "hidden",
        gap: spacing.sm,
        paddingBottom: spacing.sm,
        borderWidth: 1,
        borderRadius: 12,
    },
    image: {
        width: "100%",
        height: 96,
    },
})

export default MoleculeCategoryCard
