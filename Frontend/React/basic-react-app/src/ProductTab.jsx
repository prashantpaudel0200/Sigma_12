import Product from "./Product.jsx"

function ProductTab(){
    let options = ["Fast", "Durable", "Smooth"];
    return (
        <>
        <Product title="Phone" description="With latest display Technology" Price ={ 40000} features={options}/>
        <Product title="Laptop" description="It supports AI OS"Price ={ 200000} features={options}/>
        <Product title="Tablet" description="Big Screen, Better Learning" Price ={ 10000} features={options} />
        </>
    )
}
export default ProductTab;