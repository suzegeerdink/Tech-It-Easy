import { inventory } from '../constants/inventory';


// opdracht 2b en 2c

// Alle helpers in 1
export function getTvInfo() {
    return inventory.map(tv => ({
        fullName: tv.brand + " " + tv.type + " - " + tv.name,
        price: "€" + tv.price + ",-",
        sizes: tv.availableSizes
            .map(size => size + " inches (" + Math.round(size * 2.54) + "cm)")
            .join(" | "),
        image: tv.sourceImg,
        options: tv.options.map(option => {
            let icon;

            if (option.applicable === true) {
                icon = "src/assets/check.png";
            } else {
                icon = "src/assets/minus.png";
            }
            return {
                name: option.name,
                applicable: icon,
            };
        }),
    }));
}

