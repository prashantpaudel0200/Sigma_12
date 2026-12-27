import Price from "./Price";
import "./Product.css";

function Product ({title, idx}){
    let oldPrices = ["1,111", "2,999", "4,990", "7,600"];
    let newPrices = ["1,000", "2,700", "4,500", "7,000"];
    let description = [
        ["8000 DPI", "Programmable Buttons", "RGB Lighting"],
        ["Design for ipad Pro", "Intuitive Surface", "Wireless"],
        ["8000 DPI", "Programmable Buttons", "RGB Lighting"],
        [ "Intuitive Surface", "Wireless", "Voice Control"]    
    ]
    return(
        <div className="Product">
            <h4>{title}</h4>
            <p>{ description[idx][0] }</p>
            <p>{ description[idx][1] }</p>
            <p>{ description[idx][2] }</p>  
            <Price oldPrice={ oldPrices[idx] } newPrice={newPrices[idx]}/>
            
        </div>
    )
}
export default Product;