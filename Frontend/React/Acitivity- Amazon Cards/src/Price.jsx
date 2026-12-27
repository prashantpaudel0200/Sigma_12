export default function Price({oldPrice, newPrice}){
    let oldstyles = {
        textDecorationLine: "line-through"
    }
    let newstyles = {
        fontWeight: "bold",
    }
    let styles = {
        backgroundColor: "#e0c367",
        height: "35.5px",
        width: "200px",
        borderBottomLeftRadius: "14px",
        borderBottomRightRadius: "14px",
    }
    return (
        <div style={styles}>
            <span style={oldstyles}> {oldPrice}</span>
            &nbsp;
            <span style={newstyles}> {newPrice} </span>
        </div>
    )
}