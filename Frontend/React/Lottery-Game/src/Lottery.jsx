import { useState } from "react";
import Ticket from "./Ticket";
import genTicket from "./genTicket";
import sum from "./Sum";

export default function Lottery({n=3, winningSum=15}){
    let [ticket, setTicket] = useState(genTicket(n));
    let isWinning = sum(ticket) === winningSum;

    let buyTicket = ()=>{
        setTicket(genTicket(n));
    };

    return(
        <div>
            <h1>Lottery Game</h1>
            <Ticket ticket={ticket} />
            <br></br><br></br>
            <button onClick={buyTicket}>Buy New Ticket</button>
            <h3> {isWinning && "Congratulations You won the lottery!"} </h3>
        </div>
    )
}