import { useState } from "react"
import { StyleSheet, View } from "react-native"
import AtomIconButton from "@/components/atoms/AtomIconButton"
import AtomInput from "@/components/atoms/AtomInput"
import AtomText from "@/components/atoms/AtomText"
import type { MoleculeInputProps } from "@/types/moleculeinput.types"

function MoleculeInput(props: MoleculeInputProps) {
    const { label, error, secureTextEntry = false, ...rest } = props
    // Un champ mot de passe est masque au depart, l'oeil permet de l'afficher
    const [isVisible, setIsVisible] = useState(false)

    return <View style={styles.container}>
        <AtomText text={label} variant="label" />
        <View style={styles.field}>
            <AtomInput
                {...rest}
                accessibilityLabel={label}
                hasError={Boolean(error)}
                hasIcon={secureTextEntry}
                secureTextEntry={secureTextEntry && !isVisible}
            />
            {secureTextEntry && <View style={styles.eye}>
                <AtomIconButton
                    icon={isVisible ? "eye-off-outline" : "eye-outline"}
                    accessibilityLabel={isVisible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    onPress={() => setIsVisible((current) => !current)}
                />
            </View>}
        </View>
        <AtomText text={error} variant="caption" color="danger" />
    </View>
}

const styles = StyleSheet.create({
    container: {
        gap: 6,
    },
    field: {
        justifyContent: "center",
    },
    eye: {
        position: "absolute",
        right: 6,
    },
})

export default MoleculeInput
