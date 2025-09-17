import {inventory} from "../constants/inventory.js";

//LES 1
// opdracht 1a
export function tvsBought() {
    let total = 0;
   for (let i = 0; i < inventory.length; i++) {
       total += inventory[i].sold;
   }
   return total;
}