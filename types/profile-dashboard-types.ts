export interface Ticket {
    ticket_id: string;
    ticket_type: string;
    ticket_price: number;
    ticket_status: string;
    event: {
        event_id: string;
        event_name: string;
        event_image: string;
        event_date: string;
    };
}

export interface Users {
    user_id: string;
    user_name: string;
    user_email: string;
    user_first_login_date: string;
    user_address?: string | null;
    user_city?: string | null;
    tickets?: Ticket[];
}


export interface User {
    user_id: string;
    user_name: string;
    user_email: string;
    user_first_login_date: string;
    user_address?: string;
    user_city?: string;
}