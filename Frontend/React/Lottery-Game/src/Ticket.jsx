import TicketNum from "./TicketNum";

export default function Ticket({ ticket }) {
    return (
        <>
        <p>Ticket:</p>
           {
            ticket.map((num, idx)=>(
                <TicketNum num={num} key={idx}/>
            ))}
        </>
    );
}
