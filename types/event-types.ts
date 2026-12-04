export interface EventCardProps {
    id: string;
    name: string;
    date: string;
    location: string;
    description: string;
    imageUrl: string;
}

export interface Event {
    event_id: string;
    event_name: string;
    event_description: string;
    event_date: string;
    event_place: string;
    event_image: string;
    event_category?: string;
    tickets: {
        ticket_id: string;
        ticket_type: string;
        ticket_price: number;
        ticket_status: string;
    }[];
}