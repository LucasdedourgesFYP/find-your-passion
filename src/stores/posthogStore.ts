import { create } from 'zustand';

interface PostHogStore {
  apiKey: string;
  host: string;
  isEnabled: boolean;
  
  // Actions
  setApiKey: (apiKey: string) => void;
  setHost: (host: string) => void;
  setEnabled: (enabled: boolean) => void;
  
  // Utils
  getPostHogConfig: () => { apiKey: string; host: string; enabled: boolean };
}

export const usePostHogStore = create<PostHogStore>((set, get) => ({
  apiKey: process.env.POSTHOG_API_KEY || '',
  host: process.env.POSTHOG_HOST || 'https://app.posthog.com',
  isEnabled: process.env.ENABLE_ANALYTICS === 'true',
  
  // Actions
  setApiKey: (apiKey: string) => set({ apiKey }),
  setHost: (host: string) => set({ host }),
  setEnabled: (enabled: boolean) => set({ isEnabled: enabled }),
  
  // Utils
  getPostHogConfig: () => {
    const { apiKey, host, isEnabled } = get();
    return { apiKey, host, enabled: isEnabled };
  },
import { create } from 'zustand';

interface PostHogStore {
  apiKey: string;
  host: string;
  isEnabled: boolean;
  
  // Actions
  setApiKey: (apiKey: string) => void;
  setHost: (host: string) => void;
  setEnabled: (enabled: boolean) => void;
  
  // Utils
  getPostHogConfig: () => { apiKey: string; host: string; enabled: boolean };
}

export const usePostHogStore = create<PostHogStore>((set, get) => ({
  apiKey: process.env.POSTHOG_API_KEY || '',
  host: process.env.POSTHOG_HOST || 'https://app.posthog.com',
  isEnabled: process.env.ENABLE_ANALYTICS === 'true',
  
  // Actions
  setApiKey: (apiKey: string) => set({ apiKey }),
  setHost: (host: string) => set({ host }),
  setEnabled: (enabled: boolean) => set({ isEnabled: enabled }),
  
  // Utils
  getPostHogConfig: () => {
    const { apiKey, host, isEnabled } = get();
    return { apiKey, host, enabled: isEnabled };
  },
}));
