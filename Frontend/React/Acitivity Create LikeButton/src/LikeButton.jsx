import { useState } from "react";
export default function LikeButton(){

    let [isLiked, setIsLiked] = useState(false);
    let toggle = ()=>{
        setIsLiked(!isLiked);
    }
    let styles ={
        color: "rgb(244, 7, 7)",
    }

    return(
        <>
        <p onClick={toggle}>
           {
            isLiked ? <i className="fa-solid fa-heart" style={ styles }></i>: <i className="fa-regular fa-heart"></i>
           }
        </p>
        </>
    )
}

 