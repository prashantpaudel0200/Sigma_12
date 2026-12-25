
import "./Product.css";

function Product({ title, description, Price, features }) {
    const list = features.map((feature) => (
        <li>{feature}</li>
    ));
    let styles = {
        backgroundColor: Price>30000? "yellow": null
    };
    return (
        <div className="Product"  style={styles}>
            <h3>{title}</h3>
            <h4>Rs {Price}</h4>
            { Price>30000 ? <p>Discount of 5% is available</p>: null}
            <h5>{description}</h5>
            <ul>{list}</ul>
        </div>
    );
}
export default Product;
