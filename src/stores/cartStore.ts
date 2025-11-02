import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { CartItem, Activity, Availability } from '@/types';

interface CartStore {
  items: CartItem[];
  isLoading: boolean;

  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (activityId: string, availabilityId: string) => void;
  updateItem: (activityId: string, availabilityId: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  setLoading: (loading: boolean) => void;

  // Getters
  getItem: (activityId: string, availabilityId: string) => CartItem | undefined;
  getTotal: () => number;
  getItemCount: () => number;
  isInCart: (activityId: string, availabilityId: string) => boolean;

  // Utils
  validateCart: () => boolean;
  syncWithServer: () => Promise<void>;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      // Actions
      addItem: (item: CartItem) => {
        set((state) => {
          // Check if item already exists
          const existingIndex = state.items.findIndex(
            (i) => i.activityId === item.activityId && i.availabilityId === item.availabilityId
          );

          if (existingIndex >= 0) {
            // Update existing item
            const newItems = [...state.items];
            newItems[existingIndex] = item;
            return { items: newItems };
          } else {
            // Add new item
            return { items: [...state.items, item] };
          }
        });
      },

      removeItem: (activityId: string, availabilityId: string) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.activityId === activityId && item.availabilityId === availabilityId)
          ),
        }));
      },

      updateItem: (activityId: string, availabilityId: string, updates: Partial<CartItem>) => {
        set((state) => {
          const itemIndex = state.items.findIndex(
            (item) => item.activityId === activityId && item.availabilityId === availabilityId
          );

          if (itemIndex >= 0) {
            const newItems = [...state.items];
            newItems[itemIndex] = { ...newItems[itemIndex], ...updates };
            return { items: newItems };
          }

          return state;
        });
      },

      clearCart: () => set({ items: [] }),
      setLoading: (loading: boolean) => set({ isLoading: loading }),

      // Getters
      getItem: (activityId: string, availabilityId: string) => {
        return get().items.find(
          (item) => item.activityId === activityId && item.availabilityId === availabilityId
        );
      },

      getTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.participants, 0);
      },

      getItemCount: () => {
        return get().items.length;
      },

      isInCart: (activityId: string, availabilityId: string) => {
        return get().items.some(
          (item) => item.activityId === activityId && item.availabilityId === availabilityId
        );
      },

      // Utils
      validateCart: () => {
        const items = get().items;
        
        // Check for expired items
        const now = new Date();
        const validItems = items.filter((item) => new Date(item.dateTime) > now);
        
        // Remove expired items
        if (validItems.length !== items.length) {
          set({ items: validItems });
        }
        
        return validItems.length > 0;
      },

      syncWithServer: async () => {
        set({ isLoading: true });
        try {
          // TODO: Implement server sync
          // This would check availability and prices with the server
          console.log('Syncing cart with server...');
        } catch (error) {
          console.error('Cart sync failed:', error);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'cart-storage',
      version: 1,
    }
  )
);

// Helper functions
export const createCartItem = (
  activity: Activity,
  availability: Availability,
  participants: number
): CartItem => {
  return {
    activityId: activity.id,
    activity,
    availabilityId: availability.id,
    dateTime: availability.startTime,
    participants,
    price: availability.price?.amount || activity.price.amount,
  };
};
