import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo_key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/** Priority: 0 = low, 1 = medium, 2 = high */
export type TodoPriority = 0 | 1 | 2

export type Database = {
  public: {
    Tables: {
      todos: {
        Row: {
          id: string
          task: string
          is_complete: boolean
          created_at: string
          details: string | null
          priority: number
          due_at: string | null
        }
        Insert: {
          id?: string
          task: string
          is_complete?: boolean
          created_at?: string
          details?: string | null
          priority?: number
          due_at?: string | null
        }
        Update: {
          id?: string
          task?: string
          is_complete?: boolean
          created_at?: string
          details?: string | null
          priority?: number
          due_at?: string | null
        }
      }
    }
  }
}
