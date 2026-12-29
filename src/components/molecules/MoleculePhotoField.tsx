import { Image, StyleSheet, View } from "react-native"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import { spacing } from "@/theme"
import type { MoleculePhotoFieldProps } from "@/types/moleculephotofield.types"

function MoleculePhotoField(props: MoleculePhotoFieldProps) {
    const { photoUri, error, onCamera, onGallery } = props

    return <View style={styles.container}>
        <AtomText text="Photo" variant="label" />
        {photoUri !== "" && <Image source={{ uri: photoUri }} style={styles.photo} resizeMode="cover" />}
        <AtomButton type="secondary" text="Prendre une photo" onPress={onCamera} />
        <AtomButton type="secondary" text="Choisir dans la galerie" onPress={onGallery} />
        <AtomText text={error} variant="caption" color="danger" />
    </View>
}

const styles = StyleSheet.create({
    container: {
        gap: spacing.sm,
    },
    photo: {
        width: "100%",
        height: 200,
        borderRadius: 12,
    },
})

export default MoleculePhotoField
