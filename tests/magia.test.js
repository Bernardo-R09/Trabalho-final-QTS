//Eduardo Villela Ferreira - 2º D.S - 2026

const { usarFeitico } = require("../src/magia.js");

describe("Testes do Módulo de Uso de Magia", () => {
  
    test("Deve exibir erro caso não haja mana o suficiente para o feitiço com .toThrow()", () => {
    expect(() => usarFeitico(50, 30, 3, 40 )).toThrow("Mana insuficiente")
  });

  test("Deve exibir erro caso não hajam alvos selecionados para lançar o feitiço com .toThrow()", () => {
    expect(() => usarFeitico(50, 300, 0, 40 )).toThrow("Nenhum alvo foi selecionado")
  });

});
