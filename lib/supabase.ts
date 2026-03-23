import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: {
      getItem: async (key: string) => {
        const { SecureStore } = await import('expo-secure-store');
        return await SecureStore.getItemAsync(key);
      },
      setItem: async (key: string, value: string) => {
        const { SecureStore } = await import('expo-secure-store');
        await SecureStore.setItemAsync(key, value);
      },
      removeItem: async (key: string) => {
        const { SecureStore } = await import('expo-secure-store');
        await SecureStore.removeItemAsync(key);
      },
    },
    autoRefreshToken: true,
    persistSession: true,
    detectSessionType: true,
  },
});

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          phone: string;
          name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          phone: string;
          name?: string | null;
          avatar_url?: string | null;
        };
        Update: {
          name?: string | null;
          avatar_url?: string | null;
        };
      };
      trusted_contacts: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          phone: string;
          relationship: string;
          is_primary: boolean;
          created_at: string;
        };
        Insert: {
          user_id: string;
          name: string;
          phone: string;
          relationship: string;
          is_primary?: boolean;
        };
        Update: {
          name?: string;
          phone?: string;
          relationship?: string;
          is_primary?: boolean;
        };
      };
      sos_events: {
        Row: {
          id: string;
          user_id: string;
          latitude: number;
          longitude: number;
          timestamp: string;
          triggered: boolean;
        };
        Insert: {
          user_id: string;
          latitude: number;
          longitude: number;
          triggered?: boolean;
        };
        Update: {
          triggered?: boolean;
        };
      };
      resources: {
        Row: {
          id: string;
          title: string;
          description: string;
          category: string;
          phone: string | null;
          website: string | null;
          address: string | null;
          city: string | null;
          state: string | null;
          is_24x7: boolean;
          created_at: string;
        };
        Insert: {
          title: string;
          description: string;
          category: string;
          phone?: string | null;
          website?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          is_24x7?: boolean;
        };
        Update: {
          title?: string;
          description?: string;
          category?: string;
          phone?: string | null;
          website?: string | null;
          address?: string | null;
          city?: string | null;
          state?: string | null;
          is_24x7?: boolean;
        };
      };
    };
  };
};
