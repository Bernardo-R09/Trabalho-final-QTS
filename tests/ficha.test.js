// Otávio Roberto da Silva Costa - 2º D.S - 2026

const { criarPersonagem } = require('../src/ficha.js');

describe('Testes da Ficha de Personagem', () => {
    test('Deve criar a ficha de um guerreiro corretamente', () => {
        expect(criarPersonagem('Arthur', 'Guerreiro', 1)).toEqual({
            nome: 'Arthur',
            classe: 'Guerreiro',
            nivel: 1
        });
    });

    test('Deve criar a ficha de um mago corretamente', () => {
        expect(criarPersonagem('Merlin', 'Mago', 10)).toEqual({
            nome: 'Merlin',
            classe: 'Mago',
            nivel: 10
        });
    });

    test('Deve criar a ficha de uma arqueira corretamente', () => {
        expect(criarPersonagem('Luna', 'Arqueira', 5)).toEqual({
            nome: 'Luna',
            classe: 'Arqueira',
            nivel: 5
        });
    });
});
