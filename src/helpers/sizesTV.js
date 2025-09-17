import {bestSellingTv} from "../constants/inventory.js";
import {inventory} from "../constants/inventory.js";

// LES 1
// opdracht 2c
export function sizesTV() {
    let sizes = "";
    for (let i = 0; i < bestSellingTv.availableSizes.length; i++) {
        sizes += bestSellingTv.availableSizes[i];
        if (i < bestSellingTv.availableSizes.length - 1) {
            sizes += " inches (" + Math.round(bestSellingTv.availableSizes[i] * 2.54) + " cm) | ";
        } else {
        sizes += " inches (" + Math.round(bestSellingTv.availableSizes[i] * 2.54) + " cm) ";
        }
    }
    return sizes;
}

//LES 2 opdracht 2b
export function inventoryTvSizes() {
    return inventory.map((tv) => {
        return tv.availableSizes
            .map((size) => size + " inches (" + Math.round(size * 2.54) + " cm)")
            .join(" | ");
    });
}
