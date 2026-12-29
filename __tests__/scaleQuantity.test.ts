import { scaleQuantity } from "@/utils/scaleQuantity"

describe("scaleQuantity", () => {
    it("double les quantités quand le nombre de personnes double", () => {
        expect(scaleQuantity(200, 2, 4)).toBe(400)
    })

    it("garde la même quantité pour le même nombre de personnes", () => {
        expect(scaleQuantity(1.5, 4, 4)).toBe(1.5)
    })

    it("arrondit à 2 décimales", () => {
        expect(scaleQuantity(1, 3, 2)).toBe(0.67)
    })

    it("ne divise jamais par zéro", () => {
        expect(scaleQuantity(200, 0, 4)).toBe(200)
    })
})
