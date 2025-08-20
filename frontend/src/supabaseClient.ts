import { createClient } from '@supabase/supabase-js';

// Use environment variables for better security
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://vuhqtqcdcqqrwhxojeln.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1aHF0cWNkY3FxcndoeG9qZWxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2MTcyOTcsImV4cCI6MjA3MTE5MzI5N30.AZoDBVr1klCLf6kgQk3PSY8duXuWG9kQO9WtCnTEmoI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types for better TypeScript support
export interface Member {
  id?: number;
  name: string;
  email: string;
  phone: string;
  membership_type: string;
  join_date: string;
  photo_url?: string;
  created_at?: string;
}

export interface Payment {
  id?: number;
  member_id: number;
  amount: number;
  payment_date: string;
  payment_type: string;
  created_at?: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}