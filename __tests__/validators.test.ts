import {
    parsePositiveNumber,
    validateConfirmation,
    validateEmail,
    validatePassword,
    validatePositiveInteger,
} from "@/utils/validators"

describe("validateEmail", () => {
    it("accepte un email valide", () => {
        expect(validateEmail(" test@example.com ")).toBe("")
    })

    it.each(["", "test", "test@example", "te st@example.com"])("refuse « %s »", (email) => {
        expect(validateEmail(email)).not.toBe("")
    })
})

describe("validatePassword", () => {
    it("exige au moins 8 caractères", () => {
        expect(validatePassword("1234567")).not.toBe("")
        expect(validatePassword("12345678")).toBe("")
    })
})

describe("validateConfirmation", () => {
    it("refuse deux mots de passe différents", () => {
        expect(validateConfirmation("12345678", "12345679")).not.toBe("")
        expect(validateConfirmation("12345678", "12345678")).toBe("")
    })
})

describe("parsePositiveNumber", () => {
    it("accepte la virgule et le point", () => {
        expect(parsePositiveNumber("1,5")).toBe(1.5)
        expect(parsePositiveNumber("1.5")).toBe(1.5)
    })

    it.each(["", "0", "-2", "abc", "1e3"])("refuse « %s »", (value) => {
        expect(parsePositiveNumber(value)).toBeNull()
    })
})

describe("validatePositiveInteger", () => {
    it("refuse un nombre à virgule", () => {
        expect(validatePositiveInteger("20")).toBe("")
        expect(validatePositiveInteger("20,5")).not.toBe("")
    })
})
