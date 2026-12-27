import Price from "./Price";
import "./Product.css";

function Product ({title, idx}){
    let oldPrices = ["1111", "2999", "4990", "7600"];
    let newPrices = ["1000", "2700", "4500", "7000"];
    let description = [
        "8000 DPI",
        "Design for ipad Pro",
        "Intuitive Surface",
        "Wireless"
    ]
    return(
        <div className="Product">
            <h4>{title}</h4>
            <p>{ description[idx] }</p>
            <Price oldPrice={ oldPrices[idx] } newPrice={newPrices[idx]}/>
            
        </div>
    )
}
export default Product;