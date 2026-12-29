// Chaque validateur renvoie un message d'erreur, ou "" si la valeur est valide
const PASSWORD_MIN_LENGTH = 8

function validateRequired(value: string, message: string): string {
    return value.trim() === "" ? message : ""
}

function validateEmail(value: string): string {
    const email = value.trim()
    if (email === "") return "L'email est obligatoire"
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "L'email n'est pas valide"
}

function validatePassword(value: string): string {
    return value.length >= PASSWORD_MIN_LENGTH
        ? ""
        : `Le mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères`
}

function validateConfirmation(password: string, confirmation: string): string {
    return password === confirmation ? "" : "Les mots de passe sont différents"
}

// Accepte la virgule francaise : "1,5" devient 1.5. Renvoie null si invalide.
function parsePositiveNumber(value: string): number | null {
    const text = value.trim().replace(",", ".")
    if (!/^\d+(\.\d+)?$/.test(text)) return null
    const result = Number(text)
    return result > 0 ? result : null
}

function validatePositiveNumber(value: string): string {
    return parsePositiveNumber(value) === null ? "Entrer un nombre supérieur à 0" : ""
}

function validatePositiveInteger(value: string): string {
    const result = parsePositiveNumber(value)
    return result !== null && Number.isInteger(result) ? "" : "Entrer un nombre entier supérieur à 0"
}

export {
    parsePositiveNumber,
    validateConfirmation,
    validateEmail,
    validatePassword,
    validatePositiveInteger,
    validatePositiveNumber,
    validateRequired,
}
