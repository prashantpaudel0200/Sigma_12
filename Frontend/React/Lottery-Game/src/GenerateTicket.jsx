import { useState } from "react";

export default function GenerateTicket(){
    let [number, setnum] = useState("");
    let [result, setResult] = useState("");
    let GenTicket = ()=>{
        let num = Math.floor(Math.random()*1000);
        setnum(num);
    };
    
let checkResult = (num) => {
    let rem, sum = 0;

    while (num != 0) {
        rem = num % 10;
        sum += rem;
        num = Math.floor(num / 10);
    }

    if (sum == 15) {
        setResult("You won the lottery");
    } else {
        setResult("Better Luck Next Time");
    }
};

    return (
        <>
        <button onClick={GenTicket}>Generate Tickets:</button>
        <p> {number} </p>
        <br></br> <br></br> <br></br> <br></br>
        <button onClick={()=> checkResult(number)}>Check Result </button>
        <p>{result}</p>
        </>
    )
}

