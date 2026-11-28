//Ryan Montessi - 2º D.S - 2026

function validarNome(nome) {
    if (typeof nome !== "string" || nome.trim() === "") {
        return false
    }

    return !/\d/.test(nome)
}

function calcularBonusXP(xp, bonus) {
    return xp + bonus
}

module.exports = {
    validarNome,
    calcularBonusXP
}
