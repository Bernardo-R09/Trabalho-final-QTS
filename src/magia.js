//Eduardo Villela Ferreira - 2º D.S - 2026

function usarFeitico(mana_magia, mana_total, alvos, dano) {
  if (mana_magia > mana_total) {
    throw new Error("Mana insuficiente");
  }

  if (alvos === 0) {
    throw new Error("Nenhum alvo foi selecionado");
  }
  return `Mana restante = ${mana_total - mana_magia}
    Dano = ${dano / alvos}`;
}

module.exports = { usarFeitico };
