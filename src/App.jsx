import './App.css';
import {tvsBought} from "./helpers/tvsBought.js";
import {tvsinStock} from "./helpers/tvsinStock.js";
import {tvsToSell} from "./helpers/tvsToSell.js";
import {nameTV} from "./helpers/nameTV.js";
import {priceTV} from "./helpers/priceTV.js";
import {sizesTV} from "./helpers/sizesTV.js";
import {bestSellingTv} from "./constants/inventory.js"

import {tvTypes} from "./constants/oefenbestand.js";
import {infoSoldOutTvs} from "./constants/oefenbestand.js";
import {specificTv} from "./constants/oefenbestand.js";
import {sportsTv} from "./constants/oefenbestand.js";
import {infoBigTvs} from "./constants/oefenbestand.js";
import {ambiLightTvs} from "./constants/oefenbestand.js";
import {tvBrands} from "./constants/oefenbestand.js";

import {getTvInfo} from "./helpers/inventoryHelpers.js"; // aantal helpers in één
import {mostBoughtTvs} from "./helpers/mostBoughtTv.js"
import {lowestPriceTv} from "./helpers/lowestPriceTv.js";
import {sportsTvs} from "./helpers/sportsTvs.js"


function App() {
    tvTypes();
    infoSoldOutTvs();
    specificTv();
    sportsTv();
    infoBigTvs();
    ambiLightTvs();
    tvBrands();
    const tvs = getTvInfo();

    return (
        <div className="wrapper">
            <h1 className="between">Tech it easy dashboard</h1>
            <h2>Verkoop overzicht</h2>
            <div className="container-sales-overview">
                <article className="article-1">
                    <h2>Aantal verkochte producten</h2>
                    <h2>{tvsBought()}</h2></article>
                <article className="article-2">
                    <h2>Aantal ingekochte producten</h2>
                    <h2>{tvsinStock()}</h2></article>
                <article className="article-3">
                    <h2>Aantal te verkopen producten</h2>
                    <h2>{tvsToSell()}</h2></article>
            </div>
            <h2>Best verkochte TV</h2>
            <div className="bestSellingTv">
                <img className="tv-pictures" src={bestSellingTv.sourceImg} alt="Best Selling Tv"/>
                <article className="tvInformation">
                    <h2>{nameTV()}</h2>
                    <h2>{priceTV()}</h2>
                    <p>{sizesTV()}</p>
                    <p className="tv-assets">
                        <img src="src/assets/check.png" alt="check"/> wifi
                        <img src="src/assets/minus.png" alt="not-icon"/> speech
                        <img src="src/assets/check.png" alt="check"/> hdr
                        <img src="src/assets/check.png" alt="check"/> bluetooth
                        <img src="src/assets/minus.png" alt="not-icon"/> ambilight</p>
                </article>
            </div>
            <div className="buttons">
                <button onClick={() => console.log(mostBoughtTvs())}>Meest verkochte tv</button>
                <button onClick={() => console.log(lowestPriceTv())}>Goedkoopst eerst</button>
                <button onClick={() => console.log(sportsTvs())}>Meest geschikt voor sport eerst</button>
            </div>
            <h2>Dit zijn alle Tvs die wij verkopen: {tvBrands()}</h2>

            <div className="tv-list"> {/* staat de hele .map() methode van de inventory */}
                {tvs.map((tv, index) => (
                    <div key={index} className="inventoryTvs">
                        <img className="tv-pictures" src={tv.image} alt={tv.fullName} />
                        <article className="tvInformation">
                            <h2>{tv.fullName}</h2>
                            <h2>{tv.price}</h2>
                            <p>{tv.sizes}</p>

                            <p className="tv-assets">
                                {tv.options.map((option, index) => (<span key={index} className= "tv-option">
                                    <img src={option.applicable} alt="option" /> {option.name}</span>))}
                            </p>
                        </article>
                    </div>
                ))}
            </div>




            {/*
            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[0].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[0]}</h2>
                    <h2>{priceTV(379)}</h2>
                    <p>{inventoryTvSizes()[0]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[1].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[1]}</h2>
                    <h2>{priceTV(159)}</h2>
                    <p>{inventoryTvSizes()[1]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[2].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[2]}</h2>
                    <h2>{priceTV(709)}</h2>
                    <p>{inventoryTvSizes()[2]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[3].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[3]}</h2>
                    <h2>{priceTV(349)}</h2>
                    <p>{inventoryTvSizes()[3]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[4].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[4]}</h2>
                    <h2>{priceTV(479)}</h2>
                    <p>{inventoryTvSizes()[4]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[5].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[5]}</h2>
                    <h2>{priceTV(689)}</h2>
                    <p>{inventoryTvSizes()[5]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[6].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[6]}</h2>
                    <h2>{priceTV(109)}</h2>
                    <p>{inventoryTvSizes()[6]}</p>
                </article>
            </div>

            <div className="bestSellingTv">
                <img className="tv-pictures" src={inventory[7].sourceImg} alt="tv"/>
                <article className="tvInformation">
                    <h2>{inventoryNameTV()[7]}</h2>
                    <h2>{priceTV(161)}</h2>
                    <p>{inventoryTvSizes()[7]}</p>
                </article>
            </div>
            */}
        </div>

    )
}

export default App
