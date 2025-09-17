import {tvsinStock} from "./tvsinStock.js";
import {tvsBought} from "./tvsBought.js";

// LES 1
// Opdracht 1e
export function tvsToSell() {
    return tvsinStock() - tvsBought()

}