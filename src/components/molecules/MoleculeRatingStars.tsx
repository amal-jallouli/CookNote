import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomText from "@/components/atoms/AtomText"
import type { Rating } from "@/types/journal.types"
import type { MoleculeRatingStarsProps } from "@/types/moleculeratingstars.types"

const ratings: readonly Rating[] = [1, 2, 3, 4, 5]

function MoleculeRatingStars(props: MoleculeRatingStarsProps) {
    const { rating, onChange } = props

    // Lecture seule : un simple texte, sans bouton
    if (onChange === undefined) {
        const stars = ratings.map((value) => (value <= rating ? "★" : "☆")).join("")
        return <AtomText text={stars} color="star" />
    }

    return <View style={styles.container}>
        {ratings.map((value) => <AtomIconButton
            key={value}
            icon={value <= rating ? "star" : "star-outline"}
            accessibilityLabel={`Note ${value} sur 5`}
            color="star"
            size={32}
            onPress={() => onChange(value)}
        />)}
    </View>
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
    },
})

export default MoleculeRatingStars
