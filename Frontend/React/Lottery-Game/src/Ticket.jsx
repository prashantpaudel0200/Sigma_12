import TicketNum from "./TicketNum";

export default function Ticket({ ticket }) {
    return (
        <section aria-label="Lottery ticket">
            <p className="ticket-label">Ticket</p>
            <div className="ticket">
                {
                    ticket.map((num, idx)=>(
                        <TicketNum num={num} key={idx}/>
                    ))
                }
            </div>
        </section>
    );
}
