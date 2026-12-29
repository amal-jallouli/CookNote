import { useState } from "react"
import { useShallow } from "zustand/react/shallow"
import AtomButton from "@/components/atoms/AtomButton"
import AtomText from "@/components/atoms/AtomText"
import MoleculeInput from "@/components/molecules/MoleculeInput"
import AppLayout from "@/components/templates/AppLayout"
import type { AuthStackScreenProps } from "@/navigation/types"
import { useAuthStore } from "@/store/useAuthStore"
import type { FieldState } from "@/types/form.types"
import { validateEmail, validateRequired } from "@/utils/validators"

type LoginState = {
    email: FieldState
    password: FieldState
}

function LoginScreen(props: AuthStackScreenProps<"Login">) {
    const { navigation } = props
    const { login, clearError, status, error } = useAuthStore(useShallow((state) => ({
        login: state.login,
        clearError: state.clearError,
        status: state.status,
        error: state.error,
    })))
    const [state, setState] = useState<LoginState>({
        email: { value: "", error: "" },
        password: { value: "", error: "" },
    })
    const [showPassword, setShowPassword] = useState(false)

    const onChangeField = (field: keyof LoginState, value: string) => {
        setState((current) => ({ ...current, [field]: { value, error: "" } }))
    }

    const onSubmit = () => {
        const emailError = validateEmail(state.email.value)
        const passwordError = validateRequired(state.password.value, "Le mot de passe est obligatoire")
        setState((current) => ({
            email: { ...current.email, error: emailError },
            password: { ...current.password, error: passwordError },
        }))
        if (emailError || passwordError) return
        void login({ email: state.email.value, password: state.password.value })
    }

    const onRegister = () => {
        clearError()
        navigation.navigate("Register")
    }

    return <AppLayout title="Connexion">
        <AtomText text="CookNote" variant="title" color="primary" position="center" />
        <MoleculeInput
            label="Email"
            value={state.email.value}
            onChangeText={(value) => onChangeField("email", value)}
            error={state.email.error}
            keyboardType="email-address"
            autoCapitalize="none"
        />
        <MoleculeInput
            label="Mot de passe"
            value={state.password.value}
            onChangeText={(value) => onChangeField("password", value)}
            error={state.password.error}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
        />
        <AtomButton
            type="secondary"
            text={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            onPress={() => setShowPassword((current) => !current)}
        />
        <AtomText text={error} color="danger" position="center" />
        <AtomButton text="Se connecter" onPress={onSubmit} loading={status === "loading"} />
        <AtomButton type="secondary" text="Créer un compte" onPress={onRegister} />
    </AppLayout>
}

export default LoginScreen
