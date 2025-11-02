import { create } from 'zustand';

interface StripeStore {
  publishableKey: string;
  isEnabled: boolean;
  
  // Actions
  setPublishableKey: (key: string) => void;
  setEnabled: (enabled: boolean) => void;
  
  // Utils
  getStripeConfig: () => { publishableKey: string; enabled: boolean };
}

export const useStripeStore = create<StripeStore>((set, get) => ({
  publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
  isEnabled: !!process.env.STRIPE_PUBLISHABLE_KEY,
  
  // Actions
  setPublishableKey: (publishableKey: string) => set({ publishableKey }),
  setEnabled: (enabled: boolean) => set({ isEnabled: enabled }),
  
  // Utils
  getStripeConfig: () => {
    const { publishableKey, isEnabled } = get();
    return { publishableKey, enabled: isEnabled };
  },
}));
