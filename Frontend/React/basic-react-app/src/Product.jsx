import "./Product.css"

function Product({title, description}){
    return(
        <div className="Product">
            <h3>{ title }</h3>
            <h5>{ description }</h5>
        </div>
    )
}

export default Product;