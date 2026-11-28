//Bernardo Fernandes Ramalho - 2º D.S - 2026
const { calcularDano, calcularCura } = require('../src/combate.js');

describe('Testes de Unidade para o Módulo de Combate', () => {
    
    test('Deve calcular o dano básico corretamente com toBe', () => {
        const resultado = calcularDano(100, 30);
        expect(resultado).toBe(70);
    });

    test('O HP não deve ficar abaixo de zero ao receber dano excessivo', () => {
        const resultado = calcularDano(20, 50);
        expect(resultado).toBe(0);
        expect(resultado).toBeGreaterThanOrEqual(0);
    });

    test('Deve calcular a cura básica corretamente com toBe', () => {
        const resultado = calcularCura(50, 20, 100);
        expect(resultado).toBe(70);
    });

    test('O HP não deve ultrapassar o limite máximo ao curar', () => {
        const resultado = calcularCura(90, 30, 100);
        expect(resultado).toBe(100);
        expect(resultado).toBeLessThanOrEqual(100);
    });

});