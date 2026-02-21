export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          daily_capacity_minutes: number
          max_hard_tasks_per_day: number
          created_at: string
        }
        Insert: {
          id: string
          email: string
          daily_capacity_minutes?: number
          max_hard_tasks_per_day?: number
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          daily_capacity_minutes?: number
          max_hard_tasks_per_day?: number
          created_at?: string
        }
        Relationships: []
      }
      goals: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          target_date: string | null
          status: 'ACTIVE' | 'COMPLETED' | 'ABANDONED'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          target_date?: string | null
          status?: 'ACTIVE' | 'COMPLETED' | 'ABANDONED'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          target_date?: string | null
          status?: 'ACTIVE' | 'COMPLETED' | 'ABANDONED'
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'goals_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          }
        ]
      }
      tasks: {
        Row: {
          id: string
          goal_id: string
          user_id: string
          title: string
          description: string | null
          difficulty: 'EASY' | 'HARD'
          estimated_minutes: number
          scheduled_date: string | null
          status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          goal_id: string
          user_id: string
          title: string
          description?: string | null
          difficulty?: 'EASY' | 'HARD'
          estimated_minutes?: number
          scheduled_date?: string | null
          status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          goal_id?: string
          user_id?: string
          title?: string
          description?: string | null
          difficulty?: 'EASY' | 'HARD'
          estimated_minutes?: number
          scheduled_date?: string | null
          status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tasks_goal_id_fkey'
            columns: ['goal_id']
            isOneToOne: false
            referencedRelation: 'goals'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tasks_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      task_difficulty: 'EASY' | 'HARD'
      task_status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
      goal_status: 'ACTIVE' | 'COMPLETED' | 'ABANDONED'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
