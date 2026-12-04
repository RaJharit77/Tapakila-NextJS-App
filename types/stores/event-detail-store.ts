export interface EventDetail {
    id: string;
    name: string;
    date: string;
    location: string;
    description: string;
    imageUrl: string;
    category: string;
    tickets?: {
        id: string;
        type: string;
        price: number;
        status: string;
    }[];
}

export interface EventDetailState {
    event: EventDetail | null;
    isLoading: boolean;
    error: string | null;
    setEvent: (event: EventDetail) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clearEvent: () => void;
}