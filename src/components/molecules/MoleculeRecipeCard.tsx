import { memo } from "react"
import { Image, Pressable, StyleSheet, View } from "react-native"
import AtomBadge from "@/components/atoms/AtomBadge"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeRecipeCardProps } from "@/types/moleculerecipecard.types"
import { categoryLabels, difficultyLabels } from "@/utils/labels"

function MoleculeRecipeCard(props: MoleculeRecipeCardProps) {
    const { recipe, imageSource, onPress } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        accessibilityLabel={recipe.title}
        onPress={() => onPress(recipe.id)}
        style={({ pressed }) => [
            styles.card,
            {
                backgroundColor: colors.card,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
            },
        ]}
    >
        <Image source={imageSource} style={styles.image} resizeMode="cover" />
        <View style={styles.info}>
            <AtomText text={recipe.title} variant="subtitle" numberOfLines={2} />
            <AtomText
                text={categoryLabels[recipe.category]}
                variant="label"
                color="muted"
            />
            <View style={styles.badges}>
                <AtomBadge text={difficultyLabels[recipe.difficulty]} />
                <AtomBadge text={`${recipe.durationMin} min`} />
            </View>
        </View>
    </Pressable>
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        overflow: "hidden",
        borderWidth: 1,
        borderRadius: 12,
    },
    image: {
        width: 104,
        height: 112,
    },
    info: {
        flex: 1,
        justifyContent: "center",
        gap: spacing.xs,
        padding: 12,
    },
    badges: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: spacing.sm,
    },
})

// memo : la carte n'est pas redessinee si ses props n'ont pas change
export default memo(MoleculeRecipeCard)
