//Bernardo Fernandes Ramalho - 2º D.S - 2026
function calcularDano(hpAtual, dano) {
    let hpFinal = hpAtual - dano;
    if (hpFinal < 0) {
        hpFinal = 0;
    }
    return hpFinal;
}

function calcularCura(hpAtual, cura, hpMaximo) {
    let hpFinal = hpAtual + cura;
    if (hpFinal > hpMaximo) {
        hpFinal = hpMaximo;
    }
    return hpFinal;
}

module.exports = { calcularDano, calcularCura };