import { EventState } from '@/types/stores/event-stores';
import { create } from 'zustand';

export const useEventStore = create<EventState>((set) => ({
    events: [],
    setEvents: (events) => set({ events }),
}));