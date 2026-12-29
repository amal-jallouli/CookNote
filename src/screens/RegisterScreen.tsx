import { useEffect, useState } from "react"
import { useShallow } from "zustand/react/shallow"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeAuthLink from "@/components/molecules/MoleculeAuthLink"
import MoleculeInput from "@/components/molecules/MoleculeInput"
import AppLayout from "@/components/templates/AppLayout"
import type { AuthStackScreenProps } from "@/navigation/types"
import { useAuthStore } from "@/store/useAuthStore"
import type { FieldState } from "@/types/form.types"
import {
    validateConfirmation,
    validateEmail,
    validatePassword,
    validateRequired,
} from "@/utils/validators"

type RegisterState = {
    name: FieldState
    email: FieldState
    password: FieldState
    confirmation: FieldState
}

function RegisterScreen(props: AuthStackScreenProps<"Register">) {
    const { navigation } = props
    const { register, clearError, status, error } = useAuthStore(useShallow((state) => ({
        register: state.register,
        clearError: state.clearError,
        status: state.status,
        error: state.error,
    })))
    const [state, setState] = useState<RegisterState>({
        name: { value: "", error: "" },
        email: { value: "", error: "" },
        password: { value: "", error: "" },
        confirmation: { value: "", error: "" },
    })

    // L'erreur ne doit pas rester affichee sur l'ecran de connexion
    useEffect(() => clearError, [clearError])

    const onChangeField = (field: keyof RegisterState, value: string) => {
        setState((current) => ({ ...current, [field]: { value, error: "" } }))
    }

    const onSubmit = () => {
        const nameError = validateRequired(state.name.value, "Le nom est obligatoire")
        const emailError = validateEmail(state.email.value)
        const passwordError = validatePassword(state.password.value)
        const confirmationError = validateConfirmation(state.password.value, state.confirmation.value)
        setState((current) => ({
            name: { ...current.name, error: nameError },
            email: { ...current.email, error: emailError },
            password: { ...current.password, error: passwordError },
            confirmation: { ...current.confirmation, error: confirmationError },
        }))
        if (nameError || emailError || passwordError || confirmationError) return
        void register({
            name: state.name.value,
            email: state.email.value,
            password: state.password.value,
        })
    }

    return <AppLayout title="Inscription" onBack={() => navigation.goBack()}>
        <MoleculeInput
            label="Nom"
            value={state.name.value}
            onChangeText={(value) => onChangeField("name", value)}
            error={state.name.error}
        />
        <MoleculeInput
            label="Email"
            value={state.email.value}
            onChangeText={(value) => onChangeField("email", value)}
            error={state.email.error}
            keyboardType="email-address"
            autoCapitalize="none"
        />
        <MoleculeInput
            label="Mot de passe (8 caractères minimum)"
            value={state.password.value}
            onChangeText={(value) => onChangeField("password", value)}
            error={state.password.error}
            secureTextEntry
            autoCapitalize="none"
        />
        <MoleculeInput
            label="Confirmer le mot de passe"
            value={state.confirmation.value}
            onChangeText={(value) => onChangeField("confirmation", value)}
            error={state.confirmation.error}
            secureTextEntry
            autoCapitalize="none"
        />
        <AtomText text={error} color="danger" position="center" />
        <AtomButton text="S'inscrire" onPress={onSubmit} loading={status === "loading"} />
        <MoleculeAuthLink
            question="Déjà un compte ?"
            linkText="Se connecter"
            onPress={() => navigation.goBack()}
        />
    </AppLayout>
}

export default RegisterScreen
