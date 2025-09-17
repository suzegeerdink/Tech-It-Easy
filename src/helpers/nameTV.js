import {bestSellingTv} from "../constants/inventory.js";
import {inventory} from "../constants/inventory.js";

// LES 1
// opdracht 2a
export function nameTV() {
    return bestSellingTv.brand + " " + bestSellingTv.type + " - " + bestSellingTv.name;
}

//LES 2 opdracht 2b
export function inventoryNameTV() {
    return inventory.map((tv) => tv.brand + " " + tv.type + " - " + tv.name);
}
