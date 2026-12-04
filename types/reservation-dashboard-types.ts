export interface Ticket {
    id: string;
    type: string;
    price: number;
    status: string;
    user_id?: string;
    event_id?: string;
    event_name?: string;
    event_image?: string;
    event_date?: string;
    event_place?: string;
}

export interface ReservationDetails {
    type: string;
    count: number;
    price: number;
    total: number;
}

export interface EventDetails {
    name: string;
    image: string;
    date: string;
    place: string;
}

export interface ApiTicket {
    ticket_id: string;
    ticket_type: string;
    ticket_price: number;
    ticket_status: string;
    user_id?: string;
    event_id?: string;
}