//Ryan Montessi - 2º D.S - 2026

let { validarNome, calcularBonusXP } = require("../src/xp.test.js")


describe("Módulo de Validação de Nomes", () => {

    test("Deve aceitar nomes sem números", () => {
        let nome = "Aragorn"

        expect(nome).not.toMatch(/\d/);
        expect(validarNome(nome)).toBe(true)
    })

    test("Deve rejeitar nomes que possuem números", () => {
        let nome = "Aragorn123"

        expect(nome).toMatch(/\d/)
        expect(validarNome(nome)).toBe(false)
    })

    test("Deve rejeitar nomes vazios", () => {
        expect(validarNome("")).toBe(false)
    })

})


describe("Módulo de Cálculo de XP", () => {

    test("Deve calcular corretamente o bônus de XP", () => {
        expect(calcularBonusXP(100, 25)).toBeCloseTo(125)
    })

    test("Deve lidar corretamente com números decimais", () => {
        expect(calcularBonusXP(0.1, 0.2)).toBeCloseTo(0.3)
    })

})
