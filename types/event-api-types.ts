export interface EventApiTicket {
    ticket_id: string;
    ticket_type: string;
    ticket_price: number;
    ticket_status: string;
}

export interface EventApiResponse {
    event_id: string;
    event_name: string;
    event_description: string;
    event_date: string;
    event_place: string;
    event_image: string;
    event_category?: string;
    tickets: EventApiTicket[];
}
