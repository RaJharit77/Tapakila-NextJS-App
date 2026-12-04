export interface Ticket {
    id: string;
    type: string;
    price: number;
    status: string;
}

export interface TicketTableProps {
    tickets: Ticket[];
    itemsPerPage?: number;
}