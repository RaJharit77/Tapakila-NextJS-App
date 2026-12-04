import { EventDetailState } from '@/types/stores/event-detail-store';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export const useEventDetailStore = create<EventDetailState>()(
  devtools(
    persist(
      (set) => ({
        event: null,
        isLoading: false,
        error: null,
        setEvent: (event) => set({ event }),
        setLoading: (isLoading) => set({ isLoading }),
        setError: (error) => set({ error }),
        clearEvent: () => set({ event: null, error: null }),
      }),
      {
        name: 'event-detail-storage',
      }
    )
  )
); 