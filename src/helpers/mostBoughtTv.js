import {inventory} from "../constants/inventory.js"

// opdracht 3a

export function mostBoughtTvs() {
    return inventory.sort((a, b) => {
        if (b.sold > a.sold) return 1;
        if (b.sold < a.sold) return -1;
        return 0;
    });
}