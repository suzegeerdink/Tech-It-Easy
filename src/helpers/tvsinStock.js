import {inventory} from "../constants/inventory.js";


// LES 1
// opdracht 2c
export function tvsinStock() {
    let total = 0;
    for (let i = 0; i < inventory.length; i++) {
        total += inventory[i].originalStock;
    }
    return total;
}
