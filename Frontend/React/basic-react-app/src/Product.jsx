
import "./Product.css";

function Product({ title, description, Price, features }) {
    const list = features.map((feature) => (
        <li>{feature}</li>
    ));
    return (
        <div className="Product">
            <h3>{title}</h3>
            <h4>Rs {Price}</h4>
            { Price>30000 ? <p>Discount of 5% is available</p>: null}
            <h5>{description}</h5>
            <ul>{list}</ul>
        </div>
    );
}
export default Product;
