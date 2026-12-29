import { Image, Pressable, StyleSheet, View } from "react-native"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import { useTheme } from "@/theme/ThemeContext"
import type { MoleculeJournalCardProps } from "@/types/moleculejournalcard.types"
import { formatDate } from "@/utils/date"

function MoleculeJournalCard(props: MoleculeJournalCardProps) {
    const { entry, onPress } = props
    const { colors } = useTheme()

    return <Pressable
        accessibilityRole="button"
        accessibilityLabel={entry.recipeTitle}
        onPress={() => onPress(entry.id)}
        style={({ pressed }) => [
            styles.card,
            {
                backgroundColor: colors.card,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
            },
        ]}
    >
        <Image source={{ uri: entry.photoUri }} style={styles.image} resizeMode="cover" />
        <View style={styles.info}>
            <AtomText text={entry.recipeTitle} variant="subtitle" numberOfLines={2} />
            <AtomText text={formatDate(entry.date)} variant="label" color="muted" />
            <AtomText text={`${"★".repeat(entry.rating)}${"☆".repeat(5 - entry.rating)}`} color="star" />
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
        height: 104,
    },
    info: {
        flex: 1,
        justifyContent: "center",
        gap: spacing.xs,
        padding: 12,
    },
})

export default MoleculeJournalCard
