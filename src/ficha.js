// Otávio Roberto da Silva Costa - 2º D.S - 2026

// Cria a ficha do personagem com os dados recebidos.
function criarPersonagem(nome, classe, nivel) {
    return {
        nome: nome,
        classe: classe,
        nivel: nivel
    };
}

module.exports = { criarPersonagem };
