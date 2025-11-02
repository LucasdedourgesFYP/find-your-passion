import { create } from 'zustand';

interface SentryStore {
  dsn: string;
  environment: string;
  isEnabled: boolean;
  
  // Actions
  setDsn: (dsn: string) => void;
  setEnvironment: (environment: string) => void;
  setEnabled: (enabled: boolean) => void;
  
  // Utils
  getSentryConfig: () => { dsn: string; environment: string; enabled: boolean };
}

export const useSentryStore = create<SentryStore>((set, get) => ({
  dsn: process.env.SENTRY_DSN || '',
  environment: process.env.ENVIRONMENT || 'development',
  isEnabled: process.env.ENABLE_CRASH_REPORTING === 'true',
  
  // Actions
  setDsn: (dsn: string) => set({ dsn }),
  setEnvironment: (environment: string) => set({ environment }),
  setEnabled: (enabled: boolean) => set({ isEnabled: enabled }),
  
  // Utils
  getSentryConfig: () => {
    const { dsn, environment, isEnabled } = get();
    return { dsn, environment, enabled: isEnabled };
  },
}));
