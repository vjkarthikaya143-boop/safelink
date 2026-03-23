import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark' | 'amoled' | 'system';

interface AppState {
  theme: ThemeMode;
  themeSettings: {
    followSystem: boolean;
  };
  isOnboarded: boolean;
  hasAcceptedPrivacy: boolean;
  trustedContacts: TrustedContact[];
  lastSOSTimestamp: number | null;
  setTheme: (theme: ThemeMode) => void;
  setFollowSystem: (follow: boolean) => void;
  setOnboarded: (value: boolean) => void;
  setHasAcceptedPrivacy: (value: boolean) => void;
  addTrustedContact: (contact: TrustedContact) => void;
  removeTrustedContact: (id: string) => void;
  updateTrustedContact: (id: string, contact: Partial<TrustedContact>) => void;
  setLastSOSTimestamp: (timestamp: number | null) => void;
  clearAllData: () => void;
}

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
}

const initialState = {
  theme: 'dark' as ThemeMode,
  themeSettings: {
    followSystem: false,
  },
  isOnboarded: false,
  hasAcceptedPrivacy: false,
  trustedContacts: [],
  lastSOSTimestamp: null,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setTheme: (theme) => set({ theme }),
      setFollowSystem: (follow) =>
        set((state) => ({
          themeSettings: { ...state.themeSettings, followSystem: follow },
        })),
      setOnboarded: (value) => set({ isOnboarded: value }),
      setHasAcceptedPrivacy: (value) => set({ hasAcceptedPrivacy: value }),
      addTrustedContact: (contact) =>
        set((state) => ({
          trustedContacts: [...state.trustedContacts, contact],
        })),
      removeTrustedContact: (id) =>
        set((state) => ({
          trustedContacts: state.trustedContacts.filter((c) => c.id !== id),
        })),
      updateTrustedContact: (id, updates) =>
        set((state) => ({
          trustedContacts: state.trustedContacts.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        })),
      setLastSOSTimestamp: (timestamp) => set({ lastSOSTimestamp: timestamp }),
      clearAllData: () => set(initialState),
    }),
    {
      name: 'safelink-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        theme: state.theme,
        themeSettings: state.themeSettings,
        isOnboarded: state.isOnboarded,
        hasAcceptedPrivacy: state.hasAcceptedPrivacy,
        trustedContacts: state.trustedContacts,
        lastSOSTimestamp: state.lastSOSTimestamp,
      }),
    }
  )
);
