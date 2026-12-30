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
        <main className="lottery">
            <h1>Lottery Game</h1>
            <Ticket ticket={ticket} />
            <button className="buy-ticket" onClick={buyTicket}>Buy New Ticket</button>
            <h3 className="win-message"> {isWinning && "Congratulations You won the lottery!"} </h3>
        </main>
    )
}