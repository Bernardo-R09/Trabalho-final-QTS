//Pietro Albuini Villas - 2º D.S - 2026

const { backpack, addItem, removeItem } = require('../src/inventario.js')

describe("Inventory Management Test", () => {
    beforeEach(() => {
        backpack.length = 0;
    })
    test ("Should refuse to add items without names", () => {
        expect(() => addItem("")).toThrow("Item name invalid");
    });
    test ("Should refuse to remove items without names", () => {
        expect(() => removeItem("")).toThrow("Item name invalid");
    })
    test("Should add items correctly to the backpack", () => {
        addItem("Shield");
        expect(backpack).toContain("Shield");
    })
    test("Should remove items correctly from the backpack", () => {
        addItem("Shield");
        addItem("Health_Potion");
        removeItem("Health_Potion");
        expect(backpack).toEqual(["Shield"]);
    })

})