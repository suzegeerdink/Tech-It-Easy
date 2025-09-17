import {inventory} from "./inventory.js";


//LES 2

//opdracht 1a
export function tvTypes () {
    const allTypes = inventory.map((type) => {return type.type;})
    console.log(allTypes);
}

//opdracht 1b
export function infoSoldOutTvs() {
    const soldOutTvs = inventory.filter((soldOutTv) => {
    return soldOutTv.sold >= soldOutTv.originalStock;
});
    console.log(soldOutTvs);
}

//opdracht 1c
export function specificTv() {
    const infoNH3216SMART = inventory.find((nikkei) => {
        return nikkei.type === 'NH3216SMART';
    });
    console.log(infoNH3216SMART);
}

//opdracht 1d
export function sportsTv() {
    const listOfSportsTvs = inventory.map((tv) => {
        if (tv.refreshRate >= 100) {
            return "name: '" + tv.brand + " " + tv.name + "', suitable: " + true;
        } else {
            return "name: '" + tv.brand + " " + tv.name + "', suitable: " + false;
        }
    });
    console.log(listOfSportsTvs);
}

//opdracht 1e
export function infoBigTvs() {
    const bigTvs = inventory.filter((tv) => {
        return tv.availableSizes.some(size => size >= 65);
    });
    console.log(bigTvs);
}

// de ".some(size => size >= 65)" checkt of 1 van de available sizes 65 of hoger is.
// function some() binnen de filter() methode.

//opdracht 1f
export function ambiLightTvs() {
    const ambiLightTvs = inventory.filter((tv) => {
        return tv.options.some((option) => option.name === 'ambiLight' && option.applicable === true);
    });
    console.log(ambiLightTvs);
}

// 'option' is in this case gewoon een fill woord, het is klein voor options, maar het kan ook
// een andere benaming heten, zoals banaan. Hetzelfde als de 'tv' hierboven.

//opdracht 2a
export function tvBrands () {
    let allBrands = inventory.map((tv) => tv.brand);
    return allBrands.join(", ") + ".";
}

