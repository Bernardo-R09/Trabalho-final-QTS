//Pietro Albuini Villas - 2º D.S - 2026

let backpack = []

function addItem(item) {
    if (item === "") {
        throw new Error("Item name invalid")
    };
    backpack.push(item);
    return "Item added";
}

function removeItem(item){
    if (item === "") {
        throw new Error("Item name invalid");
    }
    if (!backpack.includes(item)) {
        throw new Error("Item not found");
    }
    backpack.splice(backpack.indexOf(item), 1);
    return "Item removed";
}

module.exports = { backpack, addItem, removeItem }