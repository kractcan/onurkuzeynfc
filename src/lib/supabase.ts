import { createClient } from '@supabase/supabase-js';
import { Business } from '@/types/business';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tablo adı
export const BUSINESSES_TABLE = 'businesses';

// Database tipini Business ile eşleştir
export type Database = {
  public: {
    Tables: {
      businesses: {
        Row: Business;
        Insert: Omit<Business, 'id'> & { id?: string };
        Update: Partial<Business>;
      };
    };
  };
};
