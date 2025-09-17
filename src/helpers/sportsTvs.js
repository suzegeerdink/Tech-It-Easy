import {inventory} from "../constants/inventory.js"

// opdracht 3c

export function sportsTvs() {
    return inventory.sort((a, b) => {
        if (b.refreshRate > a.refreshRate) return 1;
        if (b.refreshRate < a.refreshRate) return -1;
        return 0;
    });
}