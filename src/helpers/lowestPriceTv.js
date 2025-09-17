import {inventory} from "../constants/inventory.js"

// opdracht 3b

export function lowestPriceTv() {
    return inventory.sort((a, b) => {
        if (b.price < a.price) return 1;
        if (b.price > a.price) return -1;
        return 0;
    });
}